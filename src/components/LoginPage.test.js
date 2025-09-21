import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import LoginPage from './LoginPage';
import '@testing-library/jest-dom';

describe('LoginPage', () => {
  test('should render login form with email and password fields', () => {
    render(<LoginPage />);
    expect(screen.getByLabelText(/Email Address/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Password/i)).toBeInTheDocument();
  });

  test('should display a success message on successful login', async () => {
    render(<LoginPage />);

    fireEvent.change(screen.getByLabelText(/Email Address/i), { target: { value: 'test@example.com' } });
    fireEvent.change(screen.getByLabelText(/Password/i), { target: { value: 'password123' } });
    fireEvent.click(screen.getByRole('button', { name: /Sign In/i }));

    const successMessage = await screen.findByText(/Login successful!/i);
    expect(successMessage).toBeInTheDocument();
  });

  test('should display an error message on failed login', async () => {
    render(<LoginPage />);

    fireEvent.change(screen.getByLabelText(/Email Address/i), { target: { value: 'wrong@example.com' } });
    fireEvent.change(screen.getByLabelText(/Password/i), { target: { value: 'wrongpassword' } });
    fireEvent.click(screen.getByRole('button', { name: /Sign In/i }));

    const errorMessage = await screen.findByText(/Invalid email or password./i);
    expect(errorMessage).toBeInTheDocument();
  });
});