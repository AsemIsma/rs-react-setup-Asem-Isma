import type { SavedLocation } from '../types';

export type Action =
  | {
      type: 'add';
      payload: Omit<SavedLocation, 'status' | 'error'> & { status?: SavedLocation['status'] };
    }
  | { type: 'remove'; id: string }
  | { type: 'requestRefetch'; id: string }
  | { type: 'success'; id: string; tempC: number; code: number; fetchedAt: number }
  | { type: 'failure'; id: string; error: string };

export function savedLocationsReducer(state: SavedLocation[], action: Action): SavedLocation[] {
  switch (action.type) {
    case 'add': {
      const base: SavedLocation = {
        ...action.payload,
        status: action.payload.status ?? 'success',
      };
      // de-duplicate by id
      const rest = state.filter((s) => s.id !== base.id);
      return [base, ...rest];
    }
    case 'remove':
      return state.filter((s) => s.id !== action.id);
    case 'requestRefetch':
      return state.map((s) =>
        s.id === action.id ? { ...s, status: 'loading', error: undefined } : s,
      );
    case 'success':
      return state.map((s) =>
        s.id === action.id
          ? {
              ...s,
              status: 'success',
              error: undefined,
              weather: { tempC: action.tempC, code: action.code, fetchedAt: action.fetchedAt },
            }
          : s,
      );
    case 'failure':
      return state.map((s) =>
        s.id === action.id ? { ...s, status: 'error', error: action.error } : s,
      );
    default:
      return state;
  }
}
