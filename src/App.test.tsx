import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { App } from './App';
import { savedLocationsReducer } from './reducers/savedLocations';
import type { SavedLocation } from './types';
import { useReducer } from 'react';
import { waitFor } from '@testing-library/react';
import { SavedLocations } from './components/SavedLocations';
import { ErrorBoundary } from './components/ErrorBoundary';
import * as weatherApi from './api/weather';

function defer<T>() {
  let resolve!: (v: T) => void;
  let reject!: (e?: unknown) => void;
  const promise = new Promise<T>((res, rej) => {
    resolve = res;
    reject = rej;
  });
  return { promise, resolve, reject };
}

const base: SavedLocation = {
  id: 'nyc::metric',
  name: 'New York',
  latitude: 40.71427,
  longitude: -74.00597,
  units: 'metric',
  status: 'idle',
};

describe('savedLocationsReducer', () => {
  it('adds a location', () => {
    const s1 = savedLocationsReducer([], { type: 'add', payload: base });
    expect(s1).toHaveLength(1);
    expect(s1[0]).toMatchObject({ id: 'nyc::metric', name: 'New York', status: 'idle' });
    expect(s1[0]).not.toBe(base); // immutability
  });

  it('de-duplicates by id and replaces the item', () => {
    const s1 = savedLocationsReducer([], { type: 'add', payload: base });
    const s2 = savedLocationsReducer(s1, {
      type: 'add',
      payload: {
        ...base,
        status: 'success',
        weather: { tempC: 12, code: 1, fetchedAt: 123 },
      },
    });
    expect(s2).toHaveLength(1);
    expect(s2[0].weather).toEqual({ tempC: 12, code: 1, fetchedAt: 123 });
    expect(s2[0]).not.toBe(s1[0]); // replaced, not mutated
  });

  it('removes by id', () => {
    const s1 = savedLocationsReducer([], { type: 'add', payload: base });
    const s2 = savedLocationsReducer(s1, { type: 'remove', id: 'nyc::metric' });
    expect(s2).toHaveLength(0);
  });

  it('sets status to loading on requestRefetch and clears error', () => {
    const withData: SavedLocation = {
      ...base,
      status: 'success',
      weather: { tempC: 10, code: 2, fetchedAt: 1 },
      error: 'old',
    };
    const s1 = savedLocationsReducer([withData], { type: 'requestRefetch', id: withData.id });
    expect(s1[0].status).toBe('loading');
    expect(s1[0].error).toBeUndefined();
    expect(s1[0]).not.toBe(withData); // immutable update
  });

  it('applies success with new weather and status', () => {
    const loading = savedLocationsReducer([base], { type: 'requestRefetch', id: base.id });
    const s2 = savedLocationsReducer(loading, {
      type: 'success',
      id: base.id,
      tempC: 15,
      code: 3,
      fetchedAt: 999,
    });
    expect(s2[0].status).toBe('success');
    expect(s2[0].weather).toEqual({ tempC: 15, code: 3, fetchedAt: 999 });
  });

  it('applies failure with error and status', () => {
    const loading = savedLocationsReducer([base], { type: 'requestRefetch', id: base.id });
    const s2 = savedLocationsReducer(loading, {
      type: 'failure',
      id: base.id,
      error: 'network down',
    });
    expect(s2[0].status).toBe('error');
    expect(s2[0].error).toBe('network down');
  });

  it('ignores actions for unknown ids (no change)', () => {
    const s1 = [base];
    const s2 = savedLocationsReducer(s1, { type: 'requestRefetch', id: 'other' });
    expect(s2).toStrictEqual(s1); // same contents
    expect(s2).not.toBe(s1); // but a different array instance (due to .map)
  });
});

// Helpers to build simple fetch responses
function geoOk(name: string, lat = 40.71427, lon = -74.00597) {
  return {
    ok: true,
    json: async () => ({ results: [{ name, latitude: lat, longitude: lon }] }),
  } as const;
}
function geoEmpty() {
  return {
    ok: true,
    json: async () => ({ results: [] }),
  } as const;
}
function weatherOk(temp = 10, wind = 15) {
  return {
    ok: true,
    json: async () => ({
      current: { time: '2026-12-13T12:00', temperature_2m: temp, wind_speed_10m: wind },
      hourly: { time: [], temperature_2m: [], relative_humidity_2m: [], wind_speed_10m: [] },
    }),
  } as const;
}
function weatherFail() {
  return {
    ok: false,
    json: async () => ({}),
  } as const;
}

afterEach(() => {
  vi.restoreAllMocks(); // enough for these tests
});

describe('App', () => {
  it('renders the starting heading', () => {
    // Keep fetch pending so the app doesn’t crash on mount
    vi.stubGlobal('fetch', vi.fn(() => new Promise(() => {})) as unknown as typeof fetch);
    render(<App />);
    expect(screen.getByRole('heading', { name: /weather dashboard/i })).toBeInTheDocument();
  });

  it('shows loading on initial mount', () => {
    vi.stubGlobal('fetch', vi.fn(() => new Promise(() => {})) as unknown as typeof fetch);
    render(<App />);
    expect(screen.getByText(/loading weather data/i)).toBeInTheDocument();
  });

  it('shows weather after a successful initial load (New York default)', async () => {
    // Two calls for initial load: geocoding then weather
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(geoOk('New York'))
      .mockResolvedValueOnce(weatherOk(10, 15));
    vi.stubGlobal('fetch', fetchMock as unknown as typeof fetch);

    render(<App />);

    // Wait for the weather section to appear
    expect(
      await screen.findByRole('heading', { name: /weather in new york right now/i }),
    ).toBeInTheDocument();
    expect(screen.getByText(/temperature:\s*10/i)).toBeInTheDocument();
    expect(screen.getByText(/wind speed:\s*15/i)).toBeInTheDocument();

    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it('lets the user search another city and shows its weather', async () => {
    // 4 calls total: 2 for initial mount (NY), 2 for the "Paris" search
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(geoOk('New York'))
      .mockResolvedValueOnce(weatherOk(10, 15))
      .mockResolvedValueOnce(geoOk('Paris', 48.8566, 2.3522))
      .mockResolvedValueOnce(weatherOk(20, 10));
    vi.stubGlobal('fetch', fetchMock as unknown as typeof fetch);

    const user = userEvent.setup();
    render(<App />);

    // Initial load completes
    await screen.findByRole('heading', { name: /weather in new york right now/i });

    // Search for Paris
    const input = screen.getByRole('textbox');
    await user.clear(input);
    await user.type(input, 'Paris');
    await user.click(screen.getByRole('button', { name: /search/i }));

    // Then Paris results appear
    expect(
      await screen.findByRole('heading', { name: /weather in paris right now/i }),
    ).toBeInTheDocument();
    expect(screen.getByText(/temperature:\s*20/i)).toBeInTheDocument();
    expect(screen.getByText(/wind speed:\s*10/i)).toBeInTheDocument();

    expect(fetchMock).toHaveBeenCalledTimes(4);
  });

  it('shows an error when the city is not found (empty geocoding results)', async () => {
    const fetchMock = vi.fn().mockResolvedValueOnce(geoEmpty());
    vi.stubGlobal('fetch', fetchMock as unknown as typeof fetch);

    render(<App />);

    expect(await screen.findByText(/city not found/i)).toBeInTheDocument();
  });

  it('shows an error when weather API responds with non-ok', async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(geoOk('New York'))
      .mockResolvedValueOnce(weatherFail());
    vi.stubGlobal('fetch', fetchMock as unknown as typeof fetch);

    render(<App />);

    expect(await screen.findByText(/weather request failed/i)).toBeInTheDocument();
  });

  it('can keep a request pending and shows loading', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(() => new Promise<Response>(() => {})),
    );
    render(<App />);
    // Already loading on mount
    expect(screen.getByText(/loading weather data/i)).toBeInTheDocument();
  });
});

describe('SavedLocations component', () => {
  // A small harness that owns reducer state, like the real app
  function Harness({ initial }: { initial: SavedLocation[] }) {
    const [state, dispatch] = useReducer(savedLocationsReducer, initial);
    return <SavedLocations items={state} dispatch={dispatch} />;
  }

  const withWeather: SavedLocation = {
    id: 'nyc::metric',
    name: 'New York',
    latitude: 40.71427,
    longitude: -74.00597,
    units: 'metric',
    status: 'success',
    weather: { tempC: 10, code: 2, fetchedAt: 1 },
  };

  it('shows empty state message', () => {
    render(
      <SavedLocations
        items={[]}
        dispatch={() => {
          /* no-op */
        }}
      />,
    );
    expect(screen.getByText(/no saved locations yet/i)).toBeInTheDocument();
  });

  it('removes an item when Remove is clicked', async () => {
    const user = userEvent.setup();
    render(<Harness initial={[withWeather]} />);
    expect(screen.getByText(/new york/i)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /remove/i }));

    await waitFor(() => {
      expect(screen.queryByText(/new york/i)).not.toBeInTheDocument();
    });
  });

  it('refetches an item: shows Loading then updates cached temp', async () => {
    // Mock the per-item API used inside SavedLocations
    const pendingWeather = defer<Awaited<ReturnType<typeof weatherApi.fetchCurrentWeather>>>();

    const spy = vi.spyOn(weatherApi, 'fetchCurrentWeather').mockReturnValue(pendingWeather.promise);

    const user = userEvent.setup();
    render(<Harness initial={[withWeather]} />);

    await user.click(screen.getByRole('button', { name: /refetch/i }));

    // loading badge appears
    expect(screen.getByText(/loading/i)).toBeInTheDocument();
    expect(spy).toHaveBeenCalledTimes(1);
    expect(await screen.findByText(/loading/i)).toBeInTheDocument();
    expect(spy).toHaveBeenCalledTimes(1);

    // Resolve once with 21°C so the cached temp is updated
    pendingWeather.resolve({
      current: { time: '2026-12-13T12:00', temperatureC: 21, code: 3, windKmh: 0 },
    });

    expect(await screen.findByText(/Temp:\s*21°C/i)).toBeInTheDocument();
  });
});

// ---------------------- ErrorBoundary tests ----------------------

describe('ErrorBoundary', () => {
  it('shows fallback and logs when a child throws', () => {
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    const Boom = () => {
      throw new Error('boom');
    };

    render(
      <ErrorBoundary fallback={<div role="alert">Fallback UI</div>}>
        <Boom />
      </ErrorBoundary>,
    );

    expect(screen.getByRole('alert')).toHaveTextContent(/fallback ui/i);
    expect(errorSpy).toHaveBeenCalled();
    errorSpy.mockRestore();
  });
});
