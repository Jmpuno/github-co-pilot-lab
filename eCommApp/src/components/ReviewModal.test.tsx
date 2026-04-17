import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import ReviewModal from './ReviewModal';
import { Product, Review } from '../types';

describe('ReviewModal', () => {
    const mockProduct: Product = {
        id: '1',
        name: 'Test Product',
        price: 29.99,
        reviews: [
            { author: 'John Doe', comment: 'Great product!', date: '2025-01-01' },
            { author: 'Jane Smith', comment: 'Very satisfied', date: '2025-01-02' }
        ],
        inStock: true
    };

    it('should return null when product is null', () => {
        const mockOnClose = vi.fn();
        const mockOnSubmit = vi.fn();
        
        const { container } = render(
            <ReviewModal product={null} onClose={mockOnClose} onSubmit={mockOnSubmit} />
        );

        expect(container.firstChild).toBeNull();
    });

    it('should render product name in heading', () => {
        const mockOnClose = vi.fn();
        const mockOnSubmit = vi.fn();
        
        render(
            <ReviewModal product={mockProduct} onClose={mockOnClose} onSubmit={mockOnSubmit} />
        );

        expect(screen.getByText('Reviews for Test Product')).toBeInTheDocument();
    });

    it('should display existing reviews', () => {
        const mockOnClose = vi.fn();
        const mockOnSubmit = vi.fn();
        
        render(
            <ReviewModal product={mockProduct} onClose={mockOnClose} onSubmit={mockOnSubmit} />
        );

        expect(screen.getByText('John Doe')).toBeInTheDocument();
        expect(screen.getByText('Jane Smith')).toBeInTheDocument();
        expect(screen.getByText('Great product!')).toBeInTheDocument();
        expect(screen.getByText('Very satisfied')).toBeInTheDocument();
    });

    it('should display "No reviews yet" when product has no reviews', () => {
        const productNoReviews = { ...mockProduct, reviews: [] };
        const mockOnClose = vi.fn();
        const mockOnSubmit = vi.fn();
        
        render(
            <ReviewModal product={productNoReviews} onClose={mockOnClose} onSubmit={mockOnSubmit} />
        );

        expect(screen.getByText('No reviews yet.')).toBeInTheDocument();
    });

    it('should render review form with input fields', () => {
        const mockOnClose = vi.fn();
        const mockOnSubmit = vi.fn();
        
        render(
            <ReviewModal product={mockProduct} onClose={mockOnClose} onSubmit={mockOnSubmit} />
        );

        const authorInput = screen.getByPlaceholderText('Your name') as HTMLInputElement;
        const commentInput = screen.getByPlaceholderText('Your review') as HTMLTextAreaElement;

        expect(authorInput).toBeInTheDocument();
        expect(commentInput).toBeInTheDocument();
    });

    it('should call onSubmit with review data when form is submitted', () => {
        const mockOnClose = vi.fn();
        const mockOnSubmit = vi.fn();
        
        render(
            <ReviewModal product={mockProduct} onClose={mockOnClose} onSubmit={mockOnSubmit} />
        );

        const authorInput = screen.getByPlaceholderText('Your name') as HTMLInputElement;
        const commentInput = screen.getByPlaceholderText('Your review') as HTMLTextAreaElement;
        const submitButton = screen.getByText('Submit');

        fireEvent.change(authorInput, { target: { value: 'Test Author' } });
        fireEvent.change(commentInput, { target: { value: 'Test comment' } });
        fireEvent.click(submitButton);

        expect(mockOnSubmit).toHaveBeenCalledOnce();
        const callArgs = mockOnSubmit.mock.calls[0][0];
        expect(callArgs.author).toBe('Test Author');
        expect(callArgs.comment).toBe('Test comment');
        expect(callArgs.date).toBeDefined();
    });

    it('should reset form after submission', () => {
        const mockOnClose = vi.fn();
        const mockOnSubmit = vi.fn();
        
        render(
            <ReviewModal product={mockProduct} onClose={mockOnClose} onSubmit={mockOnSubmit} />
        );

        const authorInput = screen.getByPlaceholderText('Your name') as HTMLInputElement;
        const commentInput = screen.getByPlaceholderText('Your review') as HTMLTextAreaElement;
        const submitButton = screen.getByText('Submit');

        fireEvent.change(authorInput, { target: { value: 'Test Author' } });
        fireEvent.change(commentInput, { target: { value: 'Test comment' } });
        fireEvent.click(submitButton);

        expect(authorInput.value).toBe('');
        expect(commentInput.value).toBe('');
    });

    it('should render Close button', () => {
        const mockOnClose = vi.fn();
        const mockOnSubmit = vi.fn();
        
        render(
            <ReviewModal product={mockProduct} onClose={mockOnClose} onSubmit={mockOnSubmit} />
        );

        const closeButton = screen.getByText('Close');
        expect(closeButton).toBeInTheDocument();
    });

    it('should call onClose when Close button is clicked', () => {
        const mockOnClose = vi.fn();
        const mockOnSubmit = vi.fn();
        
        render(
            <ReviewModal product={mockProduct} onClose={mockOnClose} onSubmit={mockOnSubmit} />
        );

        fireEvent.click(screen.getByText('Close'));
        expect(mockOnClose).toHaveBeenCalledOnce();
    });

    it('should have modal backdrop that stops propagation on inner click', () => {
        const mockOnClose = vi.fn();
        const mockOnSubmit = vi.fn();
        
        const { container } = render(
            <ReviewModal product={mockProduct} onClose={mockOnClose} onSubmit={mockOnSubmit} />
        );

        const modalContent = container.querySelector('.modal-content');
        fireEvent.click(modalContent!);

        // onClose should not be called when clicking inside modal content
        expect(mockOnClose).not.toHaveBeenCalled();
    });

    it('should call onClose when backdrop is clicked', () => {
        const mockOnClose = vi.fn();
        const mockOnSubmit = vi.fn();
        
        const { container } = render(
            <ReviewModal product={mockProduct} onClose={mockOnClose} onSubmit={mockOnSubmit} />
        );

        const backdrop = container.querySelector('.modal-backdrop');
        fireEvent.click(backdrop!);

        expect(mockOnClose).toHaveBeenCalledOnce();
    });

    it('should render review dates', () => {
        const mockOnClose = vi.fn();
        const mockOnSubmit = vi.fn();
        
        render(
            <ReviewModal product={mockProduct} onClose={mockOnClose} onSubmit={mockOnSubmit} />
        );

        // The dates should be converted to locale date string
        const reviewItems = screen.getAllByText(/\d+\/\d+\/\d+/);
        expect(reviewItems.length).toBeGreaterThan(0);
    });
});
