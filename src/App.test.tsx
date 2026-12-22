import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the Uganda landing page at the root route', async () => {
  render(<App />);

  expect(
    await screen.findByRole('heading', { name: /where will your next home be/i })
  ).toBeInTheDocument();
  expect(screen.getAllByText(/pearl living/i).length).toBeGreaterThan(0);
  expect(screen.getAllByRole('link', { name: /guest dashboard/i }).length).toBeGreaterThan(0);
});
