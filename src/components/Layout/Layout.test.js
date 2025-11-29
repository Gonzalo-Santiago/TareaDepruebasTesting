import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { MemoryRouter, Routes, Route } from 'react-router-dom';

import Layout from './Layout';

describe('Layout', () => {
    test('renderiza Header y el contenido del Outlet (ruta hija)', () => {
        render(
            <MemoryRouter initialEntries={["/"]}>
                <Routes>
                    <Route path="/" element={<Layout />}>
                        <Route index element={<div data-testid="child">Contenido hijo</div>} />
                    </Route>
                </Routes>
            </MemoryRouter>
        );

        // Header contiene el link 'Inicio'
        expect(screen.getByText('Inicio')).toBeInTheDocument();

        // El Outlet renderiza el contenido hijo
        expect(screen.getByTestId('child')).toHaveTextContent('Contenido hijo');
    });
});
