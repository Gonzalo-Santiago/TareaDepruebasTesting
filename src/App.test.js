import { render, screen } from '@testing-library/react';
import App from './App';
import { MemoryRouter } from 'react-router-dom';

test('renders header with Inicio link', () => {
  render(
    <MemoryRouter>
      <App />
    </MemoryRouter>
  );
  const inicio = screen.getByText(/Inicio/i);
  expect(inicio).toBeInTheDocument();
});
