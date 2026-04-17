import { render, screen, fireEvent } from '@testing-library/react';
import { vi, describe, it, expect, beforeEach } from 'vitest';
import CartPage from './CartPage';
import { CartContext, CartItem } from '../context/CartContext';

// Mock components
vi.mock('./Header', () => ({
    default: () => <div data-testid="header">Header</div>
}));

vi.mock('./Footer', () => ({
    default: () => <div data-testid="footer">Footer</div>
}));

vi.mock('./CheckoutModal', () => ({
    default: ({ onConfirm, onCancel }: { onConfirm: () => void; onCancel: () => void }) => (
        <div data-testid="checkout-modal">
            <button onClick={onConfirm} data-testid="confirm-checkout">Confirm</button>
            <button onClick={onCancel} data-testid="cancel-checkout">Cancel</button>
        </div>
    )
}));

const mockCartItems: CartItem[] = [
    {
        id: '1',
        name: 'Test Product 1',
        price: 29.99,
        quantity: 2,
        image: 'test1.jpg',
        reviews: [],
        inStock: true
    },
    {
        id: '2',
        name: 'Test Product 2',
        price: 49.99,
        quantity: 1,
        image: 'test2.jpg',
        reviews: [],
        inStock: true
    }
];

const mockCartContext = {
    cartItems: mockCartItems,
    addToCart: vi.fn(),
    clearCart: vi.fn()
};

const renderWithCartContext = (cartContext = mockCartContext) => {
    return render(
        <CartContext.Provider value={cartContext}>
            <CartPage />
        </CartContext.Provider>
    );
};

describe('CartPage', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it('displays cart items when cart has items', () => {
        renderWithCartContext();
        
        expect(screen.getByText('Your Cart')).toBeInTheDocument();
        expect(screen.getByText('Test Product 1')).toBeInTheDocument();
        expect(screen.getByText('Test Product 2')).toBeInTheDocument();
        expect(screen.getByText('Price: $29.99')).toBeInTheDocument();
        expect(screen.getByText('Price: $49.99')).toBeInTheDocument();
        expect(screen.getByText('Quantity: 2')).toBeInTheDocument();
        expect(screen.getByText('Quantity: 1')).toBeInTheDocument();
    });

    it('displays empty cart message when cart is empty', () => {
        const emptyCartContext = {
            cartItems: [],
            addToCart: vi.fn(),
            clearCart: vi.fn()
        };
        renderWithCartContext(emptyCartContext);
        
        expect(screen.getByText('Your cart is empty.')).toBeInTheDocument();
    });

    it('does not display checkout button when cart is empty', () => {
        const emptyCartContext = {
            cartItems: [],
            addToCart: vi.fn(),
            clearCart: vi.fn()
        };
        renderWithCartContext(emptyCartContext);
        
        expect(screen.queryByText('Checkout')).not.toBeInTheDocument();
    });

    it('displays checkout button when cart has items', () => {
        renderWithCartContext();
        
        expect(screen.getByText('Checkout')).toBeInTheDocument();
    });

    it('shows checkout modal when checkout button is clicked', () => {
        renderWithCartContext();
        
        const checkoutButton = screen.getByText('Checkout');
        fireEvent.click(checkoutButton);
        
        expect(screen.getByTestId('checkout-modal')).toBeInTheDocument();
    });

    it('calls clearCart when order is confirmed', () => {
        const clearCartMock = vi.fn();
        const cartContextWithMock = {
            ...mockCartContext,
            clearCart: clearCartMock
        };
        renderWithCartContext(cartContextWithMock);
        
        fireEvent.click(screen.getByText('Checkout'));
        fireEvent.click(screen.getByTestId('confirm-checkout'));
        
        expect(clearCartMock).toHaveBeenCalledOnce();
    });

    it('displays order confirmation after checkout', () => {
        renderWithCartContext();
        
        fireEvent.click(screen.getByText('Checkout'));
        fireEvent.click(screen.getByTestId('confirm-checkout'));
        
        expect(screen.getByText('Your order has been processed!')).toBeInTheDocument();
    });

    it('displays ordered items in confirmation page', () => {
        renderWithCartContext();
        
        fireEvent.click(screen.getByText('Checkout'));
        fireEvent.click(screen.getByTestId('confirm-checkout'));
        
        expect(screen.getByText('Test Product 1')).toBeInTheDocument();
        expect(screen.getByText('Test Product 2')).toBeInTheDocument();
    });

    it('hides checkout modal when cancel is clicked', () => {
        renderWithCartContext();
        
        fireEvent.click(screen.getByText('Checkout'));
        expect(screen.getByTestId('checkout-modal')).toBeInTheDocument();
        
        fireEvent.click(screen.getByTestId('cancel-checkout'));
        expect(screen.queryByTestId('checkout-modal')).not.toBeInTheDocument();
    });

    it('displays header and footer', () => {
        renderWithCartContext();
        
        expect(screen.getByTestId('header')).toBeInTheDocument();
        expect(screen.getByTestId('footer')).toBeInTheDocument();
    });

    it('throws error when CartContext is not provided', () => {
        const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
        
        expect(() => {
            render(<CartPage />);
        }).toThrow('CartContext must be used within a CartProvider');
        
        consoleSpy.mockRestore();
    });

    it('displays correct product images in cart', () => {
        const { container } = renderWithCartContext();
        
        const images = container.querySelectorAll('.cart-item-image');
        expect(images.length).toBe(2);
        expect((images[0] as HTMLImageElement).src).toContain('test1.jpg');
        expect((images[1] as HTMLImageElement).src).toContain('test2.jpg');
    });

    it('displays product prices with fixed decimal places', () => {
        renderWithCartContext();
        
        expect(screen.getByText('Price: $29.99')).toBeInTheDocument();
        expect(screen.getByText('Price: $49.99')).toBeInTheDocument();
    });

    it('renders cart items in grid layout', () => {
        const { container } = renderWithCartContext();
        
        const grid = container.querySelector('.cart-items-grid');
        expect(grid).toBeInTheDocument();
        const items = grid?.querySelectorAll('.cart-item-card');
        expect(items?.length).toBe(2);
    });

    it('renders order confirmation in grid layout', () => {
        const { container } = renderWithCartContext();
        
        fireEvent.click(screen.getByText('Checkout'));
        fireEvent.click(screen.getByTestId('confirm-checkout'));
        
        const grid = container.querySelector('.cart-items-grid');
        expect(grid).toBeInTheDocument();
        const items = grid?.querySelectorAll('.cart-item-card');
        expect(items?.length).toBe(2);
    });

    it('displays order confirmation container', () => {
        const { container } = renderWithCartContext();
        
        fireEvent.click(screen.getByText('Checkout'));
        fireEvent.click(screen.getByTestId('confirm-checkout'));
        
        const confirmContainer = container.querySelector('.order-processed-container');
        expect(confirmContainer).toBeInTheDocument();
    });

    it('maintains cart state before checkout', () => {
        renderWithCartContext();
        
        expect(screen.getByText('Test Product 1')).toBeInTheDocument();
        expect(screen.getByText('Quantity: 2')).toBeInTheDocument();
    });

    it('handles single item in cart', () => {
        const singleItemCart = {
            cartItems: [mockCartItems[0]],
            addToCart: vi.fn(),
            clearCart: vi.fn()
        };
        renderWithCartContext(singleItemCart);
        
        expect(screen.getByText('Test Product 1')).toBeInTheDocument();
        expect(screen.queryByText('Test Product 2')).not.toBeInTheDocument();
    });
});
