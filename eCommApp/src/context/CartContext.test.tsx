import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { CartProvider, CartContext } from './CartContext';
import { useContext } from 'react';

describe('CartContext', () => {
    it('should provide cart context', () => {
        const TestComponent = () => {
            const context = useContext(CartContext);
            return <div>{context ? 'Has context' : 'No'}</div>;
        };

        render(
            <CartProvider>
                <TestComponent />
            </CartProvider>
        );

        expect(screen.getByText('Has context')).toBeInTheDocument();
    });

    it('should initialize with empty cart', () => {
        const TestComponent = () => {
            const context = useContext(CartContext);
            return <div data-testid="cart-length">{context?.cartItems.length}</div>;
        };

        render(
            <CartProvider>
                <TestComponent />
            </CartProvider>
        );

        expect(screen.getByTestId('cart-length')).toHaveTextContent('0');
    });

    it('should add products to cart', async () => {
        const TestComponent = () => {
            const context = useContext(CartContext);
            if (!context) return null;

            return (
                <div>
                    <div data-testid="count">{context.cartItems.length}</div>
                    <button
                        onClick={() =>
                            context.addToCart({
                                id: '1',
                                name: 'Product',
                                price: 10,
                                reviews: [],
                                inStock: true
                            })
                        }
                    >
                        Add
                    </button>
                </div>
            );
        };

        render(
            <CartProvider>
                <TestComponent />
            </CartProvider>
        );

        fireEvent.click(screen.getByText('Add'));
        
        await waitFor(() => {
            expect(screen.getByTestId('count')).toHaveTextContent('1');
        });
    });

    it('should increment quantity for same product', async () => {
        const TestComponent = () => {
            const context = useContext(CartContext);
            if (!context) return null;

            const product = { id: '1', name: 'P', price: 10, reviews: [], inStock: true };

            return (
                <div>
                    <div data-testid="qty">{context.cartItems[0]?.quantity || 0}</div>
                    <button onClick={() => context.addToCart(product)}>Add</button>
                </div>
            );
        };

        render(
            <CartProvider>
                <TestComponent />
            </CartProvider>
        );

        fireEvent.click(screen.getByText('Add'));
        fireEvent.click(screen.getByText('Add'));
        
        await waitFor(() => {
            expect(screen.getByTestId('qty')).toHaveTextContent('2');
        });
    });

    it('should clear the cart', () => {
        const TestComponent = () => {
            const context = useContext(CartContext);
            if (!context) return null;

            const product = { id: '1', name: 'P', price: 10, reviews: [], inStock: true };

            return (
                <div>
                    <div data-testid="count">{context.cartItems.length}</div>
                    <button onClick={() => context.addToCart(product)}>Add</button>
                    <button onClick={() => context.clearCart()}>Clear</button>
                </div>
            );
        };

        render(
            <CartProvider>
                <TestComponent />
            </CartProvider>
        );

        screen.getByText('Add').click();
        screen.getByText('Clear').click();
        expect(screen.getByTestId('count')).toHaveTextContent('0');
    });
});
