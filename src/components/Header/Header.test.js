import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom'; // Para tener 'matchers' de Jest
import Header from './Header';
import { MemoryRouter } from 'react-router-dom';


describe('Componente Header', () => {


    test('debe renderizar el título de la aplicación', () => {


        render(
            <MemoryRouter>
                <Header />
            </MemoryRouter>
        );


        const inicio = screen.getByText('Inicio');

        expect(inicio).toBeInTheDocument();
    });

    test('debe tener un rol de "banner"', () => {
        // Probamos por accesibilidad y semántica
        render(
            <MemoryRouter>
                <Header />
            </MemoryRouter>
        );

        // 'getByRole' es una mejor forma de buscar elementos
        const headerElement = screen.getByRole('banner');

        expect(headerElement).toBeInTheDocument();
    });

});
