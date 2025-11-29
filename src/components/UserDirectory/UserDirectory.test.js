import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';

import UserDirectory from './UserDirectory';

describe('UserDirectory', () => {
    const originalFetch = global.fetch;

    afterEach(() => {
        global.fetch = originalFetch;
        jest.clearAllMocks();
    });

    test('muestra estado de carga inicialmente', () => {
        // Mock de fetch que nunca resuelve de inmediato para comprobar loading
        global.fetch = jest.fn(() => new Promise(() => { }));

        render(<UserDirectory />);
        expect(screen.getByText('Cargando usuarios...')).toBeInTheDocument();
    });

    test('muestra lista de usuarios cuando fetch responde correctamente', async () => {
        const fakeUsers = [
            { id: 1, name: 'Juan', email: 'juan@example.com', website: 'juan.dev' },
            { id: 2, name: 'Ana', email: 'ana@example.com', website: 'ana.dev' },
        ];

        global.fetch = jest.fn(() =>
            Promise.resolve({ ok: true, json: () => Promise.resolve(fakeUsers) })
        );

        render(<UserDirectory />);

        // Esperar a que aparezca uno de los usuarios
        await waitFor(() => expect(screen.getByText('Juan')).toBeInTheDocument());
        expect(screen.getByText('📧 juan@example.com')).toBeInTheDocument();
        expect(screen.getByText('🌐 juan.dev')).toBeInTheDocument();
        expect(screen.getByText('Ana')).toBeInTheDocument();
    });

    test('muestra mensaje de error cuando fetch falla', async () => {
        global.fetch = jest.fn(() => Promise.reject(new Error('network failure')));

        render(<UserDirectory />);

        await waitFor(() => expect(screen.getByText(/Error:/)).toBeInTheDocument());
        expect(screen.getByText(/network failure/)).toBeInTheDocument();
    });
});
