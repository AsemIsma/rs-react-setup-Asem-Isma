import { useEffect, useRef } from 'react';
import type { SavedLocation } from '../types';
import { fetchCurrentWeather } from '../api/weather';
import type { Action } from '../reducers/savedLocations';

type Props = {
  items: SavedLocation[];
  dispatch: (a: Action) => void;
};

export function SavedLocations({ items, dispatch }: Props) {
  return (
    <>
      <h2>Saved locations</h2>
      {items.length === 0 && 'No saved locations yet.'}

      {items.map((item) => (
        <SavedLocationRow key={item.id} item={item} dispatch={dispatch} />
      ))}
    </>
  );
}

function SavedLocationRow({
  item,
  dispatch,
}: {
  item: SavedLocation;
  dispatch: (a: Action) => void;
}) {
  // Per-item fetch lifecycle through useEffect
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    if (item.status !== 'loading') return;

    abortRef.current?.abort();
    const ctrl = new AbortController();
    abortRef.current = ctrl;

    fetchCurrentWeather(item.latitude, item.longitude, item.units, ctrl.signal)
      .then(({ current }) => {
        dispatch({
          type: 'success',
          id: item.id,
          tempC: current.temperatureC,
          code: current.code,
          fetchedAt: Date.now(),
        });
      })
      .catch((err: unknown) => {
        if (ctrl.signal.aborted) return;
        dispatch({
          type: 'failure',
          id: item.id,
          error: err instanceof Error ? err.message : 'Refetch failed',
        });
      });

    return () => ctrl.abort();
    // We intentionally depend on item.status to run only when a refetch is requested
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [item.id, item.latitude, item.longitude, item.units, item.status]);

  return (
    <li>
      <div>
        {item.name} — {item.units}
      </div>
      {item.status === 'loading' && <div>• Loading…</div>}
      {item.status === 'error' && <div>• {item.error}</div>}
      {item.weather ? (
        <div>
          Temp: {Math.round(item.weather.tempC)}°C (stored) • fetched{' '}
          {new Date(item.weather.fetchedAt).toLocaleTimeString()}
        </div>
      ) : (
        <div>No cached weather</div>
      )}
      <button type="button" onClick={() => dispatch({ type: 'requestRefetch', id: item.id })}>
        Refetch
      </button>
      <button type="button" onClick={() => dispatch({ type: 'remove', id: item.id })}>
        Remove
      </button>
    </li>
  );
}
