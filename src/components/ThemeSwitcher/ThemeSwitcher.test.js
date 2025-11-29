import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom';

import ThemeContext from '../../context/ThemeContext';
import ThemeSwitcher from './ThemeSwitcher';

describe('ThemeSwitcher', () => {
    test('muestra Moon cuando el tema es light y llama toggleTheme al hacer click', async () => {
        const toggle = jest.fn();

        const { container } = render(
            <ThemeContext.Provider value={{ theme: 'light', toggleTheme: toggle }}>
                <ThemeSwitcher />
            </ThemeContext.Provider>
        );

        const btn = screen.getByRole('button');
        // lucide icons renderan SVG con clase `lucide-moon` o `lucide-sun`
        expect(container.querySelector('svg.lucide-moon')).toBeInTheDocument();

        await userEvent.click(btn);
        expect(toggle).toHaveBeenCalled();
    });

    test('muestra Sun cuando el tema es dark', () => {
        const toggle = jest.fn();

        const { container } = render(
            <ThemeContext.Provider value={{ theme: 'dark', toggleTheme: toggle }}>
                <ThemeSwitcher />
            </ThemeContext.Provider>
        );

        expect(container.querySelector('svg.lucide-sun')).toBeInTheDocument();
    });
});
