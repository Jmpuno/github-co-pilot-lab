import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { describe, it, expect, vi } from 'vitest';
import HomePage from './HomePage';

vi.mock('./Header', () => ({
    default: () => <div data-testid="header">Header</div>
}));

vi.mock('./Footer', () => ({
    default: () => <div data-testid="footer">Footer</div>
}));

describe('HomePage', () => {
    it('should render header and footer', () => {
        render(
            <BrowserRouter>
                <HomePage />
            </BrowserRouter>
        );

        expect(screen.getByTestId('header')).toBeInTheDocument();
        expect(screen.getByTestId('footer')).toBeInTheDocument();
    });

    it('should render welcome heading', () => {
        render(
            <BrowserRouter>
                <HomePage />
            </BrowserRouter>
        );

        expect(screen.getByText('Welcome to the The Daily Harvest!')).toBeInTheDocument();
    });

    it('should render call to action text', () => {
        render(
            <BrowserRouter>
                <HomePage />
            </BrowserRouter>
        );

        expect(screen.getByText(/Check out our products page for some great deals./)).toBeInTheDocument();
    });

    it('should render main content section', () => {
        const { container } = render(
            <BrowserRouter>
                <HomePage />
            </BrowserRouter>
        );

        const mainContent = container.querySelector('.main-content');
        expect(mainContent).toBeInTheDocument();
    });

    it('should have app class on root div', () => {
        const { container } = render(
            <BrowserRouter>
                <HomePage />
            </BrowserRouter>
        );

        const appDiv = container.querySelector('.app');
        expect(appDiv).toBeInTheDocument();
    });

    it('should render h2 heading', () => {
        const { container } = render(
            <BrowserRouter>
                <HomePage />
            </BrowserRouter>
        );

        const heading = container.querySelector('h2');
        expect(heading).toBeInTheDocument();
        expect(heading?.textContent).toContain('Welcome');
    });
});
