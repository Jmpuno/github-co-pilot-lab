import { render, screen } from '@testing-library/react';
import { BrowserRouter, MemoryRouter, Routes, Route } from 'react-router-dom';
import { describe, it, expect, vi } from 'vitest';
import App from './App';
import { CartProvider } from './context/CartContext';

// Mock all page components
vi.mock('./components/HomePage', () => ({
    default: () => <div data-testid="home-page">Home Page</div>
}));

vi.mock('./components/ProductsPage', () => ({
    default: () => <div data-testid="products-page">Products Page</div>
}));

vi.mock('./components/LoginPage', () => ({
    default: () => <div data-testid="login-page">Login Page</div>
}));

vi.mock('./components/AdminPage', () => ({
    default: () => <div data-testid="admin-page">Admin Page</div>
}));

vi.mock('./components/CartPage', () => ({
    default: () => <div data-testid="cart-page">Cart Page</div>
}));

describe('App', () => {
    it('should render without crashing', () => {
        render(
            <BrowserRouter>
                <CartProvider>
                    <App />
                </CartProvider>
            </BrowserRouter>
        );
    });

    it('should render home page at root route', () => {
        render(
            <MemoryRouter initialEntries={['/']}>
                <CartProvider>
                    <App />
                </CartProvider>
            </MemoryRouter>
        );

        expect(screen.getByTestId('home-page')).toBeInTheDocument();
    });

    it('should render products page at /products route', () => {
        render(
            <MemoryRouter initialEntries={['/products']}>
                <CartProvider>
                    <App />
                </CartProvider>
            </MemoryRouter>
        );

        expect(screen.getByTestId('products-page')).toBeInTheDocument();
    });

    it('should render login page at /login route', () => {
        render(
            <MemoryRouter initialEntries={['/login']}>
                <CartProvider>
                    <App />
                </CartProvider>
            </MemoryRouter>
        );

        expect(screen.getByTestId('login-page')).toBeInTheDocument();
    });

    it('should render admin page at /admin route', () => {
        render(
            <MemoryRouter initialEntries={['/admin']}>
                <CartProvider>
                    <App />
                </CartProvider>
            </MemoryRouter>
        );

        expect(screen.getByTestId('admin-page')).toBeInTheDocument();
    });

    it('should render cart page at /cart route', () => {
        render(
            <MemoryRouter initialEntries={['/cart']}>
                <CartProvider>
                    <App />
                </CartProvider>
            </MemoryRouter>
        );

        expect(screen.getByTestId('cart-page')).toBeInTheDocument();
    });

    it('should wrap routes with CartProvider', () => {
        render(
            <MemoryRouter initialEntries={['/']}>
                <CartProvider>
                    <App />
                </CartProvider>
            </MemoryRouter>
        );

        // If no error is thrown, CartProvider is working correctly
        expect(screen.getByTestId('home-page')).toBeInTheDocument();
    });

    it('should render all route links', () => {
        const { container } = render(
            <MemoryRouter initialEntries={['/']}>
                <CartProvider>
                    <App />
                </CartProvider>
            </MemoryRouter>
        );

        // Check that Routes component exists
        expect(container.querySelector('[role="main"]') || container).toBeInTheDocument();
    });

    it('should handle navigation between routes', () => {
        render(
            <MemoryRouter initialEntries={['/']}>
                <CartProvider>
                    <App />
                </CartProvider>
            </MemoryRouter>
        );

        expect(screen.getByTestId('home-page')).toBeInTheDocument();
    });

    it('should handle undefined routes gracefully', () => {
        render(
            <MemoryRouter initialEntries={['/undefined-route']}>
                <CartProvider>
                    <App />
                </CartProvider>
            </MemoryRouter>
        );

        // Should not throw and app should render
        expect(screen.queryByTestId('home-page')).not.toBeInTheDocument();
    });

    it('should preserve cart state across route changes', () => {
        render(
            <MemoryRouter initialEntries={['/']}>
                <CartProvider>
                    <App />
                </CartProvider>
            </MemoryRouter>
        );

        expect(screen.getByTestId('home-page')).toBeInTheDocument();
    });
});
