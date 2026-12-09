import { render, screen } from '@testing-library/react';
import { App } from './app';

// Smoke test — proves the Vitest + RTL + jsdom + jest-dom setup works.
// The real dataset is ~90 MB, so the fetch is stubbed with a one-country fixture.
describe('App', () => {
  beforeEach(() => {
    vi.stubGlobal(
      'fetch',
      vi.fn(() =>
        Promise.resolve(
          Response.json({
            Germany: {
              iso_code: 'DEU',
              data: [{ year: 2020, population: 83_000_000, co2: 647 }],
            },
          }),
        ),
      ),
    );
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('renders the dashboard once the data has loaded', async () => {
    render(<App />);
    expect(
      await screen.findByRole('heading', { name: /co₂ emissions data explorer/iu }),
    ).toBeInTheDocument();
  });
});
