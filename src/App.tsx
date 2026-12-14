/**
 * Placeholder starting point.
 * 
 *Suggested API: **[Open-Meteo](https://open-meteo.com/)** (no API key). You may use any key-free public
API, or a tiny local mock. **Do not build a backend** — the focus is React.

 * This is a coaching starter, not a finished app. Do NOT ask the AI to fill in
 * the whole Weather Dashboard here — read TASK.md, plan the approach with your
 * assistant, and build it in small, understood steps. Replace this component as
 * you go, and record each decision in CHANGELOG.md.
 */

import { useEffect, useMemo, useReducer, useState } from 'react';
import { geocodeCity, fetchCurrentWeather } from './api/weather';
import { useLocalStorage } from './hooks/useLocalStorage';
import { ErrorBoundary } from './components/ErrorBoundary';
import { SearchBar } from './components/SearchBar';
import { WeatherCard } from './components/WeatherCard';
import { SavedLocations } from './components/SavedLocations';
import { savedLocationsReducer } from './reducers/savedLocations';
import type { Units, SavedLocation } from './types';

type Search = { city: string; units: Units; requestId: number };
type Current = {
  city: string;
  latitude: number;
  longitude: number;
  tempC: number;
  windKmh: number;
  code: number;
  time: string;
};

function isSavedLocationArray(value: unknown): value is SavedLocation[] {
  return (
    Array.isArray(value) &&
    value.every(
      (item) =>
        typeof item === 'object' &&
        item !== null &&
        typeof (item as { id?: unknown }).id === 'string' &&
        typeof (item as { name?: unknown }).name === 'string',
    )
  );
}

export function App() {
  // Search controls
  const [draftCity, setDraftCity] = useState('New York');
  const [units, setUnits] = useState<Units>('metric');
  const [search, setSearch] = useState<Search>({ city: 'New York', units: 'metric', requestId: 0 });
  // Current search lifecycle
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [current, setCurrent] = useState<Current | null>(null);

  // Saved locations with persistence
  const [persisted, setPersisted] = useLocalStorage<SavedLocation[]>(
    'saved-locations',
    [],
    isSavedLocationArray,
  );
  const [saved, dispatch] = useReducer(savedLocationsReducer, persisted);

  // Keep localStorage in sync
  useEffect(() => setPersisted(saved), [saved, setPersisted]);

  // Fetch on submit (effect-driven)
  useEffect(() => {
    const ctrl = new AbortController();
    setLoading(true);
    setError(null);
    setCurrent(null);

    geocodeCity(search.city, ctrl.signal)
      .then((loc) =>
        fetchCurrentWeather(loc.latitude, loc.longitude, search.units, ctrl.signal).then(
          ({ current }) => ({
            loc,
            current,
          }),
        ),
      )
      .then(({ loc, current }) => {
        if (ctrl.signal.aborted) return;
        setCurrent({
          city: loc.name,
          latitude: loc.latitude,
          longitude: loc.longitude,
          tempC: current.temperatureC,
          windKmh: current.windKmh,
          code: current.code,
          time: current.time,
        });
      })
      .catch((err: unknown) => {
        if (!ctrl.signal.aborted) setError(err instanceof Error ? err.message : 'Request failed');
      })
      .finally(() => {
        if (!ctrl.signal.aborted) setLoading(false);
      });

    return () => ctrl.abort();
  }, [search]);

  // Add current result to saved list
  function addCurrentToSaved() {
    if (!current) return;
    const id = `${current.city}::${units}`;
    dispatch({
      type: 'add',
      payload: {
        id,
        name: current.city,
        latitude: current.latitude,
        longitude: current.longitude,
        units,
        weather: { tempC: current.tempC, code: current.code, fetchedAt: Date.now() },
        status: 'success',
      },
    });
  }

  // We need real coordinates for refetches; store them when we fetch
  // Derive a memo to tell if the current card can be saved with coords
  const canSave = useMemo(() => Boolean(current), [current]);

  // UI crash trigger for ErrorBoundary
  const [shouldCrash, setShouldCrash] = useState(false);
  if (shouldCrash) {
    // throw inside boundary below
    throw new Error('Test crash');
  }

  return (
    <main>
      <h1>Weather Dashboard</h1>
      <ErrorBoundary fallback={<div role="alert">Something went wrong (fallback UI)</div>}>
        <SearchBar
          value={draftCity}
          units={units}
          onChange={setDraftCity}
          onUnitsChange={setUnits}
          onSubmit={() =>
            setSearch((s) => ({ city: draftCity, units, requestId: s.requestId + 1 }))
          }
          onCrash={() => setShouldCrash(true)}
        />

        {loading && <output>Loading weather data...</output>}
        {error && <output role="alert">{error}</output>}

        {current && (
          <>
            <WeatherCard
              city={current.city}
              time={current.time}
              tempC={current.tempC}
              windKmh={current.windKmh}
              code={current.code}
              units={units}
            />
            <button onClick={addCurrentToSaved} disabled={!canSave}>
              Save location
            </button>
          </>
        )}

        <SavedLocations items={saved} dispatch={dispatch} />
      </ErrorBoundary>
    </main>
  );
}
