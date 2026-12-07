import { render, screen } from '@testing-library/react';
import App from './App';
import { BrowserRouter } from 'react-router-dom';
import axios from 'axios';
import { API_URL } from './utils/constants';

beforeEach(() => {
  jest.spyOn(axios, 'get').mockImplementation((url) => {
    if (url === `${API_URL}/api/category/?format=json`) {
      return Promise.resolve({ data: { status: 'success', data: [] } });
    }
    return Promise.resolve({ data: { status: 'fail' } });
  });
});

afterEach(() => {
  jest.restoreAllMocks();
});

test('renders learn react link', async () => {
  render(<App />, { wrapper: BrowserRouter });
  expect(await screen.findByText(/Welcome/i)).toBeInTheDocument();
});
