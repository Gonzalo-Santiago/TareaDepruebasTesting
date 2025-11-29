import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';

import Welcome from './Welcome';

describe('Welcome', () => {
    test('muestra mensaje especial para desarrollador (case-insensitive)', () => {
        render(<Welcome nombre="Desarrollador" />);
        expect(screen.getByText('Hola desarrollador eres un crack')).toBeInTheDocument();
        expect(screen.getByText('Este es un componente modularizado.')).toBeInTheDocument();
    });

    test('muestra mensaje de bienvenida con nombre', () => {
        render(<Welcome nombre="Gonzalo" />);
        expect(screen.getByText('Bienvenido Gonzalo!')).toBeInTheDocument();
        expect(screen.getByText('Este es un componente modularizado.')).toBeInTheDocument();
    });
});
