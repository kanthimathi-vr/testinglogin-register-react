import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import RegisterPage from './RegisterPage';
import '@testing-library/jest-dom';

describe('RegisterPage', () => {

  test('should render registration form with all fields', () => {
    render(<RegisterPage />);

    expect(screen.getByLabelText(/Full Name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Email Address/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/^Password$/i)).toBeInTheDocument(); 
    expect(screen.getByLabelText(/Confirm Password/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Register/i })).toBeInTheDocument();
  });
  
  test('should show success message on successful registration', async () => {
    render(<RegisterPage />);

    fireEvent.change(screen.getByLabelText(/Full Name/i), { target: { value: 'John Doe' } });
    fireEvent.change(screen.getByLabelText(/Email Address/i), { target: { value: 'john@example.com' } });
    fireEvent.change(screen.getByLabelText(/^Password$/i), { target: { value: 'pass123' } });
    fireEvent.change(screen.getByLabelText(/Confirm Password/i), { target: { value: 'pass123' } });

    fireEvent.click(screen.getByRole('button', { name: /Register/i }));

    const successMessage = await screen.findByText(/Registration successful/i);

    expect(successMessage).toBeInTheDocument();
    expect(successMessage).toHaveTextContent('Registration successful!');
  });
});