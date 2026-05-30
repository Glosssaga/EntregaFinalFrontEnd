import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { describe, it, expect } from 'vitest';
import App from './App';
import { AuthProvider } from './context/AuthContext';

describe('App Component', () => {
  it('renders without crashing and shows TrustGO title', () => {
    render(
      <AuthProvider>
        <App />
      </AuthProvider>
    );
    
    // La aplicación renderiza múltiples veces la palabra TrustGO, por lo que buscamos el array
    const elements = screen.getAllByText(/TrustGO/i);
    expect(elements.length).toBeGreaterThan(0);
  });
});
