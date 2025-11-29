import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { MemoryRouter } from 'react-router-dom';

// Mocks seguros para firestore y config para pruebas unitarias
jest.mock('../../firebaseConfig', () => ({ db: {} }));
jest.mock('firebase/firestore', () => ({
    collection: jest.fn(),
    query: jest.fn(),
    orderBy: jest.fn(),
    onSnapshot: jest.fn(),
}));

import * as firestore from 'firebase/firestore';
import ThemeContext from '../../context/ThemeContext';
import Historial from './History';

describe('Historial (History)', () => {
    beforeEach(() => {
        // collection should return an object that carries the collection name
        firestore.collection.mockImplementation((db, name) => ({ __collectionName: name }));
        // query simply forwards the collection reference
        firestore.query.mockImplementation((col) => col);
        firestore.orderBy.mockImplementation(() => { });
        firestore.onSnapshot.mockReset();
    });

    test('muestra mensajes cuando no hay datos', () => {
        // onSnapshot será llamado dos veces (una por cada useEffect). Hacemos que llame
        // al callback con un snapshot vacío en ambas invocaciones.
        firestore.onSnapshot
            .mockImplementationOnce((q, cb) => {
                cb({ forEach: (fn) => { } });
                return () => { };
            })
            .mockImplementationOnce((q, cb) => {
                cb({ forEach: (fn) => { } });
                return () => { };
            });

        render(
            <ThemeContext.Provider value={{ theme: 'light' }}>
                <MemoryRouter>
                    <Historial />
                </MemoryRouter>
            </ThemeContext.Provider>
        );

        expect(screen.getByText('Historial de Tareas Eliminadas')).toBeInTheDocument();
        expect(screen.getByText('No hay tareas eliminadas aún')).toBeInTheDocument();
        expect(screen.getByText('Historial de Tareas Completadas')).toBeInTheDocument();
        expect(screen.getByText('No hay tareas completadas aún')).toBeInTheDocument();
    });

    test('muestra tareas eliminadas y completadas cuando hay datos', () => {
        const deleted = [
            { id: 'd1', text: 'Eliminada 1', deletedAt: { toDate: () => new Date('2020-01-01') } },
        ];
        const completed = [
            { id: 'c1', text: 'Completada 1', completedAt: { toDate: () => new Date('2020-02-02') } },
        ];

        firestore.onSnapshot
            .mockImplementationOnce((q, cb) => {
                cb({ forEach: (fn) => deleted.forEach((d) => fn({ id: d.id, data: () => ({ text: d.text, deletedAt: d.deletedAt }) })) });
                return () => { };
            })
            .mockImplementationOnce((q, cb) => {
                cb({ forEach: (fn) => completed.forEach((c) => fn({ id: c.id, data: () => ({ text: c.text, completedAt: c.completedAt }) })) });
                return () => { };
            });

        render(
            <ThemeContext.Provider value={{ theme: 'light' }}>
                <MemoryRouter>
                    <Historial />
                </MemoryRouter>
            </ThemeContext.Provider>
        );

        // Verificar que los textos de las tareas aparecen
        expect(screen.getByText('Eliminada 1')).toBeInTheDocument();
        expect(screen.getByText('Completada 1')).toBeInTheDocument();
    });
});
