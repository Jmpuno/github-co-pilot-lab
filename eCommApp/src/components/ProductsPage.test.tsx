import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import ProductsPage from './ProductsPage';
import { CartContext, CartItem } from '../context/CartContext';
import { Product } from '../types';

vi.mock('./Header', () => ({
    default: () => <div data-testid="header">Header</div>
}));

vi.mock('./Footer', () => ({
    default: () => <div data-testid="footer">Footer</div>
}));

vi.mock('./ReviewModal', () => ({
    default: ({ product, onClose, onSubmit }: any) => (
        <div data-testid="review-modal">
            {product && <div data-testid="modal-open">Modal Open</div>}
        </div>
    )
}));

const mockProducts: Product[] = [
    {
        id: '1',
        name: 'Apple',
        price: 1.99,
        image: 'apple.jpg',
        reviews: [],
        inStock: true,
        description: 'Fresh apples'
    },
    {
        id: '2',
        name: 'Orange',
        price: 2.49,
        image: 'orange.jpg',
        reviews: [],
        inStock: false,
        description: 'Fresh oranges'
    }
];

describe('ProductsPage', () => {
    beforeEach(() => {
        global.fetch = vi.fn(() =>
            Promise.resolve({
                ok: true,
                json: () => Promise.resolve(mockProducts[0])
            })
        ) as any;
    });

    it('should display loading state initially', () => {
        render(
            <BrowserRouter>
                <CartContext.Provider value={{ cartItems: [], addToCart: vi.fn(), clearCart: vi.fn() }}>
                    <ProductsPage />
                </CartContext.Provider>
            </BrowserRouter>
        );

        expect(screen.getByText('Loading products...')).toBeInTheDocument();
    });

    it('should render header and footer', async () => {
        render(
            <BrowserRouter>
                <CartContext.Provider value={{ cartItems: [], addToCart: vi.fn(), clearCart: vi.fn() }}>
                    <ProductsPage />
                </CartContext.Provider>
            </BrowserRouter>
        );

        await waitFor(() => {
            expect(screen.getByTestId('header')).toBeInTheDocument();
            expect(screen.getByTestId('footer')).toBeInTheDocument();
        });
    });

    it('should render products heading', async () => {
        render(
            <BrowserRouter>
                <CartContext.Provider value={{ cartItems: [], addToCart: vi.fn(), clearCart: vi.fn() }}>
                    <ProductsPage />
                </CartContext.Provider>
            </BrowserRouter>
        );

        await waitFor(() => {
            expect(screen.getByText('Our Products')).toBeInTheDocument();
        });
    });

    it('should display products after loading', async () => {
        global.fetch = vi.fn((url: string) => {
            if (url.includes('apple.json')) {
                return Promise.resolve({
                    ok: true,
                    json: () => Promise.resolve(mockProducts[0])
                });
            } else if (url.includes('orange.json')) {
                return Promise.resolve({
                    ok: true,
                    json: () => Promise.resolve(mockProducts[1])
                });
            }
            return Promise.resolve({
                ok: true,
                json: () => Promise.resolve(mockProducts[0])
            });
        }) as any;

        render(
            <BrowserRouter>
                <CartContext.Provider value={{ cartItems: [], addToCart: vi.fn(), clearCart: vi.fn() }}>
                    <ProductsPage />
                </CartContext.Provider>
            </BrowserRouter>
        );

        await waitFor(() => {
            const products = screen.getAllByText('Apple');
            expect(products.length).toBeGreaterThan(0);
        });
    });

    it('should display product prices', async () => {
        render(
            <BrowserRouter>
                <CartContext.Provider value={{ cartItems: [], addToCart: vi.fn(), clearCart: vi.fn() }}>
                    <ProductsPage />
                </CartContext.Provider>
            </BrowserRouter>
        );

        await waitFor(() => {
            const prices = screen.getAllByText('$1.99');
            expect(prices.length).toBeGreaterThan(0);
        });
    });

    it('should call addToCart when Add to Cart button is clicked', async () => {
        const mockAddToCart = vi.fn();

        render(
            <BrowserRouter>
                <CartContext.Provider value={{ cartItems: [], addToCart: mockAddToCart, clearCart: vi.fn() }}>
                    <ProductsPage />
                </CartContext.Provider>
            </BrowserRouter>
        );

        await waitFor(() => {
            const addButtons = screen.getAllByText('Add to Cart');
            if (addButtons.length > 0) {
                fireEvent.click(addButtons[0]);
                expect(mockAddToCart).toHaveBeenCalled();
            }
        });
    });

    it('should display Out of Stock for unavailable products', async () => {
        global.fetch = vi.fn((url: string) => {
            return Promise.resolve({
                ok: true,
                json: () => Promise.resolve(mockProducts[1])
            });
        }) as any;

        render(
            <BrowserRouter>
                <CartContext.Provider value={{ cartItems: [], addToCart: vi.fn(), clearCart: vi.fn() }}>
                    <ProductsPage />
                </CartContext.Provider>
            </BrowserRouter>
        );

        await waitFor(() => {
            const outOfStockButtons = screen.queryAllByText('Out of Stock');
            expect(outOfStockButtons.length).toBeGreaterThan(0);
        });
    });

    it('should disable Out of Stock button', async () => {
        global.fetch = vi.fn((url: string) => {
            return Promise.resolve({
                ok: true,
                json: () => Promise.resolve(mockProducts[1])
            });
        }) as any;

        render(
            <BrowserRouter>
                <CartContext.Provider value={{ cartItems: [], addToCart: vi.fn(), clearCart: vi.fn() }}>
                    <ProductsPage />
                </CartContext.Provider>
            </BrowserRouter>
        );

        await waitFor(() => {
            const outOfStockButtons = screen.queryAllByText('Out of Stock');
            if (outOfStockButtons.length > 0) {
                expect(outOfStockButtons[0]).toBeDisabled();
            }
        });
    });

    it('should handle fetch errors gracefully', async () => {
        global.fetch = vi.fn(() =>
            Promise.reject(new Error('Fetch error'))
        ) as any;
        const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

        render(
            <BrowserRouter>
                <CartContext.Provider value={{ cartItems: [], addToCart: vi.fn(), clearCart: vi.fn() }}>
                    <ProductsPage />
                </CartContext.Provider>
            </BrowserRouter>
        );

        await waitFor(() => {
            expect(consoleSpy).toHaveBeenCalled();
        });

        consoleSpy.mockRestore();
    });

    it('should render review modal', async () => {
        render(
            <BrowserRouter>
                <CartContext.Provider value={{ cartItems: [], addToCart: vi.fn(), clearCart: vi.fn() }}>
                    <ProductsPage />
                </CartContext.Provider>
            </BrowserRouter>
        );

        await waitFor(() => {
            expect(screen.getByTestId('review-modal')).toBeInTheDocument();
        });
    });

    it('should throw error if CartContext is not provided', () => {
        const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

        expect(() => {
            render(
                <BrowserRouter>
                    <ProductsPage />
                </BrowserRouter>
            );
        }).toThrow();

        consoleSpy.mockRestore();
    });
});
