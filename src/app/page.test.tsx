import { render, screen } from '@testing-library/react';
import Home from './page';

// Smoke test — proves the Vitest + RTL + jsdom + jest-dom setup works.
// Synchronous components render in RTL as usual; async Server Components don't — cover those with E2E.
describe('Home', () => {
  it('renders the starting heading', () => {
    render(<Home />);
    expect(screen.getByRole('heading', { name: /start here/iu })).toBeInTheDocument();
  });
});
