import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom';



import TodoItem from './TodoItem';

describe('TodoItem', () => {
    const task = { id: '1', text: 'Tarea de prueba', isComplete: false };

    test('renderiza texto, checkbox y botones; dispara callbacks', async () => {
        const onToggleComplete = jest.fn();
        const onDeleteTask = jest.fn();

        render(
            <TodoItem task={task} onToggleComplete={onToggleComplete} onDeleteTask={onDeleteTask} />
        );

        // texto
        expect(screen.getByText('Tarea de prueba')).toBeInTheDocument();

        // checkbox
        const checkbox = screen.getByRole('checkbox');
        expect(checkbox).not.toBeChecked();
        await userEvent.click(checkbox);
        expect(onToggleComplete).toHaveBeenCalledWith('1');

        // botón borrar
        const deleteBtn = screen.getByRole('button');
        await userEvent.click(deleteBtn);
        expect(onDeleteTask).toHaveBeenCalledWith('1');
    });

    test('muestra clase completed y checkbox marcado cuando isComplete es true', () => {
        const completedTask = { ...task, isComplete: true };
        const onToggleComplete = jest.fn();
        const onDeleteTask = jest.fn();

        const { container } = render(
            <TodoItem task={completedTask} onToggleComplete={onToggleComplete} onDeleteTask={onDeleteTask} />
        );

        expect(container.querySelector('.todo-item')).toHaveClass('completed');
        const checkbox = screen.getByRole('checkbox');
        expect(checkbox).toBeChecked();
    });
});
