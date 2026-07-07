import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the routed landing page', () => {
  render(<App />);
  expect(screen.getByText(/choose a webpage/i)).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /routine manager/i })).toHaveAttribute('href', '/routine-manager');
  expect(screen.getByRole('link', { name: /health hub/i })).toHaveAttribute('href', '/health-hub');
});
