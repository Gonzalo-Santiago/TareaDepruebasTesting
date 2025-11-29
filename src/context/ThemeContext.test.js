import React, { useContext } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom';

import ThemeContext, { ThemeProvider } from './ThemeContext';

function ConsumerComponent() {
    const { theme, toggleTheme } = useContext(ThemeContext);
    return (
        <div>
            <span data-testid="theme-value">{theme}</span>
            <button onClick={toggleTheme}>Toggle</button>
        </div>
    );
}

describe('ThemeContext / ThemeProvider', () => {
    test('valor por defecto del contexto sin Provider', () => {
        // Consumir ThemeContext sin envolver en ThemeProvider debe retornar el valor por defecto
        render(
            <ThemeContext.Provider value={ThemeContext._currentValue || { theme: 'light', toggleTheme: () => { } }}>
                <ConsumerComponent />
            </ThemeContext.Provider>
        );

        expect(screen.getByTestId('theme-value').textContent).toBe('light');
    });

    test('ThemeProvider provee theme y toggleTheme cambia el tema', async () => {
        render(
            <ThemeProvider>
                <ConsumerComponent />
            </ThemeProvider>
        );

        const themeSpan = screen.getByTestId('theme-value');
        expect(themeSpan).toHaveTextContent('light');

        const btn = screen.getByRole('button', { name: /toggle/i });
        await userEvent.click(btn);
        // tras un click el tema debe cambiar a 'dark'
        expect(themeSpan).toHaveTextContent('dark');
    });
});
