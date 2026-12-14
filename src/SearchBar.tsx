import type { Units } from '../types';

type Props = {
  value: string;
  onChange(value: string): void;
  units: Units;
  onUnitsChange(u: Units): void;
  onSubmit(): void;
  onCrash?: () => void;
};

export function SearchBar({ value, onChange, units, onUnitsChange, onSubmit, onCrash }: Props) {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit();
      }}
      aria-label="search-form"
    >
      <input
        aria-label="city"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Enter city"
      />
      <select
        aria-label="units"
        value={units}
        onChange={(e) => onUnitsChange(e.target.value as Units)}
      >
        <option value="metric">Metric (°C, km/h)</option>
        <option value="imperial">Imperial (°F, mph)</option>
      </select>
      <button type="submit">Search</button>
      {onCrash && (
        <button type="button" onClick={onCrash}>
          Crash
        </button>
      )}
    </form>
  );
}
