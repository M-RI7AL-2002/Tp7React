import { render, screen, fireEvent } from '@testing-library/react';
import Compteur from "./Compteur";

test('incrémente le compteur au clic', () => {
  render(<Compteur />);
  const button = screen.getByText('+');
  fireEvent.click(button);
  expect(screen.getByText('Compteur : 1')).toBeInTheDocument();
});