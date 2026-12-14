import type { Units } from '../types';

function formatTemp(tempC: number, units: Units) {
  return units === 'metric' ? `${Math.round(tempC)}°C` : `${Math.round((tempC * 9) / 5 + 32)}°F`;
}

export function WeatherCard(props: {
  city: string;
  time: string;
  tempC: number;
  code: number;
  windKmh: number;
  units: Units;
}) {
  const { city, time, tempC, code, windKmh, units } = props;
  return (
    <section>
      <h2>Weather in {city} Right Now</h2>
      <p>Time: {time}</p>
      <p>Temperature: {formatTemp(tempC, units)}</p>
      <p>
        Wind speed: {Math.round(windKmh)} {units === 'metric' ? 'km/h' : 'mph'}
      </p>
      <p>Code: {code}</p>
    </section>
  );
}
