import React from 'react';
import { fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import HomePage from './HomePage';
import { UGANDA_STAYS } from '../../data/ugandaStays';

const renderHome = () =>
  render(
    <MemoryRouter>
      <HomePage />
    </MemoryRouter>
  );

test('shows the hero, search and featured stays', () => {
  renderHome();

  expect(screen.getByRole('heading', { name: /where will your next home be/i })).toBeInTheDocument();
  expect(screen.getByRole('search', { name: /search stays/i })).toBeInTheDocument();
  expect(screen.getByText('Kololo Heights')).toBeInTheDocument();
  expect(screen.getByText(/Now open in 13 districts/i)).toBeInTheDocument();
});

test('destination search filters the stay catalog', () => {
  renderHome();

  const select = screen.getByRole('combobox', { name: /destination/i });
  fireEvent.change(select, { target: { value: 'Jinja' } });
  fireEvent.click(screen.getByRole('button', { name: /^search$/i }));

  expect(screen.getByText('Jinja Nile Lodge')).toBeInTheDocument();
  expect(screen.queryByText('Kololo Heights')).not.toBeInTheDocument();
});

test('district chips filter stays and All Uganda restores the list', () => {
  renderHome();

  const filters = screen.getByRole('group', { name: /filter stays by district/i });
  fireEvent.click(within(filters).getByRole('button', { name: /Entebbe/i }));

  expect(screen.getByText('Entebbe Lakeview')).toBeInTheDocument();
  expect(screen.queryByText('Jinja Nile Lodge')).not.toBeInTheDocument();

  fireEvent.click(within(filters).getByRole('button', { name: /All Uganda/i }));
  expect(screen.getByRole('button', { name: /view all 14 apartments/i })).toBeInTheDocument();
});

test('what you see button lists the full portfolio', () => {
  renderHome();

  fireEvent.click(screen.getByRole('button', { name: /view all 14 apartments/i }));

  expect(screen.getAllByText(/View stay/i)).toHaveLength(UGANDA_STAYS.length);
});

test('long-stay selector updates the discount', () => {
  renderHome();

  fireEvent.click(screen.getByRole('button', { name: /1 year/i }));

  expect(screen.getByText(/−38%/)).toBeInTheDocument();
});

test('newsletter form confirms the subscription', () => {
  renderHome();

  const email = screen.getByRole('textbox', { name: /email address/i });
  fireEvent.change(email, { target: { value: 'guest@example.com' } });
  fireEvent.click(screen.getByRole('button', { name: /get 5% off/i }));

  expect(screen.getByRole('status')).toHaveTextContent(/you are on the list/i);
});
