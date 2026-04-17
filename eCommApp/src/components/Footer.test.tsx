import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import Footer from './Footer';

describe('Footer', () => {
    it('should render footer element', () => {
        const { container } = render(<Footer />);
        const footer = container.querySelector('footer');
        expect(footer).toBeInTheDocument();
        expect(footer).toHaveClass('app-footer');
    });

    it('should display copyright text', () => {
        render(<Footer />);
        expect(screen.getByText(/2025 The Daily Harvest. All rights reserved./)).toBeInTheDocument();
    });

    it('should render footer inside a paragraph', () => {
        const { container } = render(<Footer />);
        const paragraph = container.querySelector('footer p');
        expect(paragraph).toBeInTheDocument();
    });

    it('should contain copyright symbol', () => {
        render(<Footer />);
        const text = screen.getByText(/2025 The Daily Harvest. All rights reserved./);
        expect(text.textContent).toContain('©');
    });
});
