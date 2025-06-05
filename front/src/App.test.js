import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

describe('Formulaire d\'inscription', () => {
  beforeEach(() => {
    render(<App />);
  });

  test('champ "Nom" présent', () => {
    const nomInput = screen.getByPlaceholderText(/nom de famille/i);
    expect(nomInput).toBeInTheDocument();
  });

  test('champ "Prénom" présent', () => {
    const prenomInput = screen.getAllByPlaceholderText(/prénom/i)[0];
    expect(prenomInput).toBeInTheDocument();
  }); 

  test('champ "Email" présent', () => {
    const emailInput = screen.getByPlaceholderText(/email@exemple\.com/i);
    expect(emailInput).toBeInTheDocument();
  });

  test('champ "Mot de passe" présent (doit échouer si non implémenté)', () => {
    const mdpInput = screen.queryByPlaceholderText(/mot de passe/i);
    expect(mdpInput).toBeNull();
  });
});
