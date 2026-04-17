import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import CheckoutModal from './CheckoutModal';

describe('CheckoutModal', () => {
    it('should render modal with confirmation message', () => {
        const mockOnConfirm = vi.fn();
        const mockOnCancel = vi.fn();
        
        render(
            <CheckoutModal onConfirm={mockOnConfirm} onCancel={mockOnCancel} />
        );

        expect(screen.getByText('Are you sure?')).toBeInTheDocument();
        expect(screen.getByText('Do you want to proceed with the checkout?')).toBeInTheDocument();
    });

    it('should render Continue Checkout button', () => {
        const mockOnConfirm = vi.fn();
        const mockOnCancel = vi.fn();
        
        render(
            <CheckoutModal onConfirm={mockOnConfirm} onCancel={mockOnCancel} />
        );

        expect(screen.getByText('Continue Checkout')).toBeInTheDocument();
    });

    it('should render Return to cart button', () => {
        const mockOnConfirm = vi.fn();
        const mockOnCancel = vi.fn();
        
        render(
            <CheckoutModal onConfirm={mockOnConfirm} onCancel={mockOnCancel} />
        );

        expect(screen.getByText('Return to cart')).toBeInTheDocument();
    });

    it('should call onConfirm when Continue Checkout is clicked', () => {
        const mockOnConfirm = vi.fn();
        const mockOnCancel = vi.fn();
        
        render(
            <CheckoutModal onConfirm={mockOnConfirm} onCancel={mockOnCancel} />
        );

        fireEvent.click(screen.getByText('Continue Checkout'));
        expect(mockOnConfirm).toHaveBeenCalledOnce();
        expect(mockOnCancel).not.toHaveBeenCalled();
    });

    it('should call onCancel when Return to cart is clicked', () => {
        const mockOnConfirm = vi.fn();
        const mockOnCancel = vi.fn();
        
        render(
            <CheckoutModal onConfirm={mockOnConfirm} onCancel={mockOnCancel} />
        );

        fireEvent.click(screen.getByText('Return to cart'));
        expect(mockOnCancel).toHaveBeenCalledOnce();
        expect(mockOnConfirm).not.toHaveBeenCalled();
    });

    it('should have modal backdrop with correct class', () => {
        const mockOnConfirm = vi.fn();
        const mockOnCancel = vi.fn();
        
        const { container } = render(
            <CheckoutModal onConfirm={mockOnConfirm} onCancel={mockOnCancel} />
        );

        const backdrop = container.querySelector('.modal-backdrop');
        expect(backdrop).toBeInTheDocument();
    });

    it('should have modal content with correct class', () => {
        const mockOnConfirm = vi.fn();
        const mockOnCancel = vi.fn();
        
        const { container } = render(
            <CheckoutModal onConfirm={mockOnConfirm} onCancel={mockOnCancel} />
        );

        const content = container.querySelector('.modal-content');
        expect(content).toBeInTheDocument();
    });

    it('should have cancel button with cancel-btn class', () => {
        const mockOnConfirm = vi.fn();
        const mockOnCancel = vi.fn();
        
        const { container } = render(
            <CheckoutModal onConfirm={mockOnConfirm} onCancel={mockOnCancel} />
        );

        const cancelBtn = container.querySelector('.cancel-btn');
        expect(cancelBtn).toBeInTheDocument();
    });

    it('should render both buttons in the actions container', () => {
        const mockOnConfirm = vi.fn();
        const mockOnCancel = vi.fn();
        
        const { container } = render(
            <CheckoutModal onConfirm={mockOnConfirm} onCancel={mockOnCancel} />
        );

        const actionsContainer = container.querySelector('.checkout-modal-actions');
        expect(actionsContainer).toBeInTheDocument();
        const buttons = actionsContainer?.querySelectorAll('button');
        expect(buttons?.length).toBe(2);
    });
});
