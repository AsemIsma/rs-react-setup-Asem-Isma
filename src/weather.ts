import type { Units, CurrentWeather } from '../types';

function unitsToQuery(units: Units) {
  // Open-Meteo units
  return units === 'metric'
    ? { temperature_unit: 'celsius', windspeed_unit: 'kmh' }
    : { temperature_unit: 'fahrenheit', windspeed_unit: 'mph' };
}

export async function geocodeCity(name: string, signal?: AbortSignal) {
  const r = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(name)}&count=1`,
    { signal },
  );
  if (!r.ok) throw new Error('Failed to geocode');
  const data = await r.json();
  const loc = data.results?.[0];
  if (!loc) throw new Error('City not found');
  return {
    name: loc.name as string,
    latitude: loc.latitude as number,
    longitude: loc.longitude as number,
  };
}

export async function fetchCurrentWeather(
  latitude: number,
  longitude: number,
  units: Units,
  signal?: AbortSignal,
): Promise<{ current: CurrentWeather }> {
  const u = unitsToQuery(units);
  const params = new URLSearchParams({
    latitude: String(latitude),
    longitude: String(longitude),
    current: 'temperature_2m,weather_code,wind_speed_10m',
    hourly: 'temperature_2m,relative_humidity_2m,wind_speed_10m',
    temperature_unit: String(u.temperature_unit),
    windspeed_unit: String(u.windspeed_unit),
  });

  const r = await fetch(`https://api.open-meteo.com/v1/forecast?${params.toString()}`, { signal });
  if (!r.ok) throw new Error('Weather request failed');
  const data = await r.json();

  // Normalize to Celsius for storage; if response is Fahrenheit, convert back
  const isF = u.temperature_unit === 'fahrenheit';
  const tempRaw = Number(data.current?.temperature_2m);
  const temperatureC = isF ? ((tempRaw - 32) * 5) / 9 : tempRaw;
  const windRaw = Number(data.current?.wind_speed_10m ?? 0);

  return {
    current: {
      time: String(data.current?.time ?? ''),
      temperatureC,
      code: Number(data.current?.weather_code ?? 0),
      windKmh: isF ? windRaw : windRaw,
    },
  };
}
