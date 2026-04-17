import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { describe, it, expect } from 'vitest';
import Header from './Header';

const renderWithRouter = (component: React.ReactElement) => {
    return render(<BrowserRouter>{component}</BrowserRouter>);
};

describe('Header', () => {
    it('should render the header with title', () => {
        renderWithRouter(<Header />);
        expect(screen.getByText('The Daily Harvest')).toBeInTheDocument();
    });

    it('should render navigation links', () => {
        renderWithRouter(<Header />);
        expect(screen.getByText('Home')).toBeInTheDocument();
        expect(screen.getByText('Products')).toBeInTheDocument();
        expect(screen.getByText('Cart')).toBeInTheDocument();
    });

    it('should render Admin Login button', () => {
        renderWithRouter(<Header />);
        expect(screen.getByText('Admin Login')).toBeInTheDocument();
    });

    it('should have correct navigation links pointing to correct routes', () => {
        renderWithRouter(<Header />);
        
        const homeLink = screen.getByText('Home').closest('a');
        expect(homeLink).toHaveAttribute('href', '/');

        const productsLink = screen.getByText('Products').closest('a');
        expect(productsLink).toHaveAttribute('href', '/products');

        const cartLink = screen.getByText('Cart').closest('a');
        expect(cartLink).toHaveAttribute('href', '/cart');

        const loginLink = screen.getByText('Admin Login').closest('a');
        expect(loginLink).toHaveAttribute('href', '/login');
    });

    it('should render navigation in a header element', () => {
        const { container } = renderWithRouter(<Header />);
        const header = container.querySelector('header');
        expect(header).toBeInTheDocument();
        expect(header).toHaveClass('app-header');
    });

    it('should render nav element with links', () => {
        const { container } = renderWithRouter(<Header />);
        const nav = container.querySelector('nav');
        expect(nav).toBeInTheDocument();
        const links = nav?.querySelectorAll('a');
        expect(links?.length).toBe(4);
    });
});
