import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the solar savings calculator', () => {
  render(<App />);
  expect(screen.getByText(/solar savings mission control/i)).toBeInTheDocument();
  expect(screen.getByLabelText(/utility rate/i)).toBeInTheDocument();
  expect(screen.getByLabelText(/annual kwh used/i)).toBeInTheDocument();
  expect(screen.getByLabelText(/solar rate/i)).toBeInTheDocument();
});
