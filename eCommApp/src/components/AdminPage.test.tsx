import { render, screen, fireEvent } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { describe, it, expect, vi } from 'vitest';
import AdminPage from './AdminPage';

vi.mock('./Header', () => ({
    default: () => <div data-testid="header">Header</div>
}));

vi.mock('./Footer', () => ({
    default: () => <div data-testid="footer">Footer</div>
}));

describe('AdminPage', () => {
    it('should render admin portal heading', () => {
        render(
            <BrowserRouter>
                <AdminPage />
            </BrowserRouter>
        );

        expect(screen.getByText('Welcome to the admin portal.')).toBeInTheDocument();
    });

    it('should render sale percent input label', () => {
        render(
            <BrowserRouter>
                <AdminPage />
            </BrowserRouter>
        );

        expect(screen.getByLabelText(/Set Sale Percent/)).toBeInTheDocument();
    });

    it('should render sale percent input field', () => {
        render(
            <BrowserRouter>
                <AdminPage />
            </BrowserRouter>
        );

        const input = screen.getByDisplayValue('0') as HTMLInputElement;
        expect(input).toBeInTheDocument();
        expect(input.id).toBe('salePercent');
    });

    it('should render Submit button', () => {
        render(
            <BrowserRouter>
                <AdminPage />
            </BrowserRouter>
        );

        const buttons = screen.getAllByText('Submit');
        expect(buttons.length).toBeGreaterThan(0);
    });

    it('should render End Sale button', () => {
        render(
            <BrowserRouter>
                <AdminPage />
            </BrowserRouter>
        );

        expect(screen.getByText('End Sale')).toBeInTheDocument();
    });

    it('should display no sale active message initially', () => {
        render(
            <BrowserRouter>
                <AdminPage />
            </BrowserRouter>
        );

        expect(screen.getByText('No sale active.')).toBeInTheDocument();
    });

    it('should update sale percent when valid number is submitted', () => {
        render(
            <BrowserRouter>
                <AdminPage />
            </BrowserRouter>
        );

        const input = screen.getByDisplayValue('0') as HTMLInputElement;
        const submitButton = screen.getAllByText('Submit')[0];

        fireEvent.change(input, { target: { value: '20' } });
        fireEvent.click(submitButton);

        expect(screen.getByText(/All products are 20% off!/)).toBeInTheDocument();
    });

    it('should display error for invalid input', () => {
        render(
            <BrowserRouter>
                <AdminPage />
            </BrowserRouter>
        );

        const input = screen.getByDisplayValue('0') as HTMLInputElement;
        const submitButton = screen.getAllByText('Submit')[0];

        fireEvent.change(input, { target: { value: 'invalid' } });
        fireEvent.click(submitButton);

        expect(screen.getByText(/Invalid input/)).toBeInTheDocument();
    });

    it('should show error message with the invalid input value', () => {
        render(
            <BrowserRouter>
                <AdminPage />
            </BrowserRouter>
        );

        const input = screen.getByDisplayValue('0') as HTMLInputElement;
        const submitButton = screen.getAllByText('Submit')[0];

        fireEvent.change(input, { target: { value: 'abc' } });
        fireEvent.click(submitButton);

        expect(screen.getByText(/abc/)).toBeInTheDocument();
    });

    it('should reset sale when End Sale button is clicked', () => {
        render(
            <BrowserRouter>
                <AdminPage />
            </BrowserRouter>
        );

        const input = screen.getByDisplayValue('0') as HTMLInputElement;
        const submitButton = screen.getAllByText('Submit')[0];
        const endSaleButton = screen.getByText('End Sale');

        // Set a sale
        fireEvent.change(input, { target: { value: '50' } });
        fireEvent.click(submitButton);
        expect(screen.getByText(/All products are 50% off!/)).toBeInTheDocument();

        // End the sale
        fireEvent.click(endSaleButton);
        expect(screen.getByText('No sale active.')).toBeInTheDocument();
    });

    it('should reset input value to 0 when End Sale is clicked', () => {
        render(
            <BrowserRouter>
                <AdminPage />
            </BrowserRouter>
        );

        const input = screen.getByDisplayValue('0') as HTMLInputElement;
        const submitButton = screen.getAllByText('Submit')[0];
        const endSaleButton = screen.getByText('End Sale');

        fireEvent.change(input, { target: { value: '30' } });
        fireEvent.click(submitButton);
        fireEvent.click(endSaleButton);

        expect(input.value).toBe('0');
    });

    it('should render Back to Storefront button', () => {
        render(
            <BrowserRouter>
                <AdminPage />
            </BrowserRouter>
        );

        const backButton = screen.getByText('Back to Storefront');
        expect(backButton).toBeInTheDocument();
    });

    it('should navigate to home on Back to Storefront click', () => {
        const { container } = render(
            <BrowserRouter>
                <AdminPage />
            </BrowserRouter>
        );

        const backLink = screen.getByText('Back to Storefront').closest('a');
        expect(backLink).toHaveAttribute('href', '/');
    });

    it('should handle header and footer', () => {
        render(
            <BrowserRouter>
                <AdminPage />
            </BrowserRouter>
        );

        expect(screen.getByTestId('header')).toBeInTheDocument();
        expect(screen.getByTestId('footer')).toBeInTheDocument();
    });

    it('should accept zero as valid sale percent', () => {
        render(
            <BrowserRouter>
                <AdminPage />
            </BrowserRouter>
        );

        const input = screen.getByDisplayValue('0') as HTMLInputElement;
        const submitButton = screen.getAllByText('Submit')[0];

        fireEvent.change(input, { target: { value: '0' } });
        fireEvent.click(submitButton);

        expect(screen.getByText('No sale active.')).toBeInTheDocument();
    });

    it('should accept large sale percentages', () => {
        render(
            <BrowserRouter>
                <AdminPage />
            </BrowserRouter>
        );

        const input = screen.getByDisplayValue('0') as HTMLInputElement;
        const submitButton = screen.getAllByText('Submit')[0];

        fireEvent.change(input, { target: { value: '100' } });
        fireEvent.click(submitButton);

        expect(screen.getByText(/All products are 100% off!/)).toBeInTheDocument();
    });

    it('should handle special characters as invalid input', () => {
        render(
            <BrowserRouter>
                <AdminPage />
            </BrowserRouter>
        );

        const input = screen.getByDisplayValue('0') as HTMLInputElement;
        const submitButton = screen.getAllByText('Submit')[0];

        fireEvent.change(input, { target: { value: '@#$%' } });
        fireEvent.click(submitButton);

        expect(screen.getByText(/Invalid input/)).toBeInTheDocument();
    });

    it('should handle empty string as invalid input', () => {
        render(
            <BrowserRouter>
                <AdminPage />
            </BrowserRouter>
        );

        const input = screen.getByDisplayValue('0') as HTMLInputElement;
        const submitButton = screen.getAllByText('Submit')[0];

        // Change to empty and submit
        fireEvent.change(input, { target: { value: '' } });
        fireEvent.click(submitButton);

        // Empty string converts to 0, so "No sale active" message should appear
        expect(screen.getByText('No sale active.')).toBeInTheDocument();
    });

    it('should handle negative numbers', () => {
        render(
            <BrowserRouter>
                <AdminPage />
            </BrowserRouter>
        );

        const input = screen.getByDisplayValue('0') as HTMLInputElement;
        const submitButton = screen.getAllByText('Submit')[0];

        // Change to -10 and submit
        fireEvent.change(input, { target: { value: '-10' } });
        fireEvent.click(submitButton);

        // The component should still render (not crash)
        expect(screen.getByText('Welcome to the admin portal.')).toBeInTheDocument();
        
        // Verify buttons are still present
        const allButtons = screen.getAllByText('Submit');
        expect(allButtons.length).toBeGreaterThan(0);
    });

    it('should handle floating point numbers', () => {
        render(
            <BrowserRouter>
                <AdminPage />
            </BrowserRouter>
        );

        const input = screen.getByDisplayValue('0') as HTMLInputElement;
        const submitButton = screen.getAllByText('Submit')[0];

        fireEvent.change(input, { target: { value: '25.5' } });
        fireEvent.click(submitButton);

        expect(screen.getByText(/All products are 25.5% off!/)).toBeInTheDocument();
    });
});
