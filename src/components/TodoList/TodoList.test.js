import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom';

import ThemeContext from '../../context/ThemeContext';
import TodoList from './TodoList';

// Mocks para firebase
jest.mock('../../firebaseConfig', () => ({ db: {} }));
jest.mock('firebase/firestore', () => ({
    collection: jest.fn(),
    query: jest.fn(),
    orderBy: jest.fn(),
    onSnapshot: jest.fn(),
    addDoc: jest.fn(),
    doc: jest.fn(),
    updateDoc: jest.fn(),
    deleteDoc: jest.fn(),
    getDocs: jest.fn(),
    where: jest.fn(),
    serverTimestamp: jest.fn(() => new Date()),
}));

import * as firestore from 'firebase/firestore';

describe('TodoList', () => {
    beforeEach(() => {
        firestore.collection.mockImplementation((db, name) => ({ __collectionName: name }));
        firestore.query.mockImplementation((col) => col);
        firestore.orderBy.mockImplementation(() => { });
        firestore.onSnapshot.mockReset();
        firestore.addDoc.mockReset();
        firestore.updateDoc.mockReset();
        firestore.deleteDoc.mockReset();
        firestore.getDocs.mockReset();
        // make async firestore functions resolve by default to avoid unhandled undefined
        firestore.addDoc.mockResolvedValue(undefined);
        firestore.updateDoc.mockResolvedValue(undefined);
        firestore.deleteDoc.mockResolvedValue(undefined);
        firestore.getDocs.mockResolvedValue({ forEach: (fn) => { } });
    });

    test('renderiza título y lista vacía cuando no hay tareas', () => {
        firestore.onSnapshot.mockImplementationOnce((q, cb) => {
            cb({ forEach: (fn) => { } });
            return () => { };
        });

        render(
            <ThemeContext.Provider value={{ theme: 'light' }}>
                <TodoList />
            </ThemeContext.Provider>
        );

        expect(screen.getByText('Mi Lista de Tareas')).toBeInTheDocument();
        // no debe haber elementos <li>
        expect(screen.queryAllByRole('listitem').length).toBe(0);
    });

    test('muestra tareas y responde a acciones (toggle/delete/add)', async () => {
        const tasks = [
            { id: 't1', text: 'Tarea 1', completed: false },
            { id: 't2', text: 'Tarea 2', completed: true },
        ];

        firestore.onSnapshot.mockImplementationOnce((q, cb) => {
            cb({ forEach: (fn) => tasks.forEach((t) => fn({ id: t.id, data: () => ({ text: t.text, completed: t.completed }) })) });
            return () => { };
        });

        render(
            <ThemeContext.Provider value={{ theme: 'light' }}>
                <TodoList />
            </ThemeContext.Provider>
        );

        // aparecen ambas tareas
        expect(screen.getByText('Tarea 1')).toBeInTheDocument();
        expect(screen.getByText('Tarea 2')).toBeInTheDocument();

        // el item completado tiene clase 'completed'
        const completedItem = screen.getByText('Tarea 2').closest('li');
        expect(completedItem).toHaveClass('completed');

        // botones de completar y eliminar existen
        const buttons = screen.getAllByRole('button');
        expect(buttons.length).toBeGreaterThanOrEqual(2);

        // Simular marcar como completada sobre la tarea no completada (Tarea 1)
        const task1Item = screen.getByText('Tarea 1').closest('li');
        const completeBtnTask1 = task1Item.querySelector('.complete-btn');
        await userEvent.click(completeBtnTask1);
        expect(firestore.updateDoc).toHaveBeenCalled();

        // Simular agregar una tarea: escribir en input y enviar
        const input = screen.getByPlaceholderText('Añade una nueva tarea...');
        await userEvent.type(input, 'Nueva tarea');
        const addBtn = screen.getByRole('button', { name: /Agregar/i });
        await userEvent.click(addBtn);
        expect(firestore.addDoc).toHaveBeenCalled();
    });
});
