import { render, screen, fireEvent, within } from '@testing-library/react';
import App from './App';
import { getProducts } from './api';
jest.mock('./api');
beforeEach(() => {
  localStorage.clear();
  getProducts.mockResolvedValue([{ id: 2, name: 'Roses', price: 30 }]);
});

test('removes only the selected copy of a product', async () => {
  render(<App />);
  fireEvent.click(screen.getByRole('link', { name: 'Catalog' }));
  const roses = (await screen.findByRole('heading', { name: 'Roses' })).parentElement;
  const add = within(roses).getByRole('button', { name: /add to cart/i });
  fireEvent.click(add);
  fireEvent.click(add);
  fireEvent.click(add);
  fireEvent.click(screen.getByRole('link', { name: 'Cart (3)' }));
  fireEvent.click(screen.getAllByRole('button', { name: 'Remove' })[1]);
  expect(screen.getAllByRole('button', { name: 'Remove' })).toHaveLength(2);
  expect(screen.getByRole('link', { name: 'Cart (2)' })).toBeInTheDocument();
});
