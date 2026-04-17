import { describe, it, expect } from 'vitest';
import { formatPrice, calculateTotal, validateEmail } from './helpers';

describe('helpers.ts', () => {
    describe('formatPrice', () => {
        it('should format a price as USD currency', () => {
            expect(formatPrice(29.99)).toBe('$29.99');
        });

        it('should format whole numbers with .00', () => {
            expect(formatPrice(100)).toBe('$100.00');
        });

        it('should format small decimal values', () => {
            expect(formatPrice(0.99)).toBe('$0.99');
        });

        it('should format zero', () => {
            expect(formatPrice(0)).toBe('$0.00');
        });

        it('should format large numbers with commas', () => {
            expect(formatPrice(1000.50)).toBe('$1,000.50');
        });

        it('should handle negative numbers', () => {
            expect(formatPrice(-50)).toContain('-');
        });

        it('should handle very large numbers', () => {
            expect(formatPrice(999999.99)).toContain('999,999.99');
        });
    });

    describe('calculateTotal', () => {
        it('should calculate total for multiple items', () => {
            const items = [
                { price: 29.99, quantity: 2 },
                { price: 49.99, quantity: 1 }
            ];
            expect(calculateTotal(items)).toBe(109.97);
        });

        it('should calculate total for single item', () => {
            const items = [{ price: 25.00, quantity: 1 }];
            expect(calculateTotal(items)).toBe(25.00);
        });

        it('should handle empty array', () => {
            expect(calculateTotal([])).toBe(0);
        });

        it('should handle quantities of zero', () => {
            const items = [
                { price: 10, quantity: 0 },
                { price: 20, quantity: 0 }
            ];
            expect(calculateTotal(items)).toBe(0);
        });

        it('should handle large quantities', () => {
            const items = [{ price: 10, quantity: 1000 }];
            expect(calculateTotal(items)).toBe(10000);
        });

        it('should handle decimal prices and quantities', () => {
            const items = [
                { price: 10.50, quantity: 3 },
                { price: 5.25, quantity: 2 }
            ];
            const result = calculateTotal(items);
            // 10.50 * 3 = 31.5, 5.25 * 2 = 10.5, total = 42
            expect(result).toBeCloseTo(42, 2);
        });

        it('should handle floating point precision', () => {
            const items = [
                { price: 0.1, quantity: 3 },
                { price: 0.2, quantity: 4 }
            ];
            const total = calculateTotal(items);
            // Allow for floating point errors
            expect(total).toBeCloseTo(1.1, 2);
        });
    });

    describe('validateEmail', () => {
        it('should validate correct email format', () => {
            expect(validateEmail('user@example.com')).toBe(true);
        });

        it('should validate email with numbers', () => {
            expect(validateEmail('user123@example.com')).toBe(true);
        });

        it('should validate email with dots in local part', () => {
            expect(validateEmail('user.name@example.com')).toBe(true);
        });

        it('should validate email with hyphen in domain', () => {
            expect(validateEmail('user@my-example.com')).toBe(true);
        });

        it('should reject email without @', () => {
            expect(validateEmail('userexample.com')).toBe(false);
        });

        it('should reject email without domain', () => {
            expect(validateEmail('user@')).toBe(false);
        });

        it('should reject email without local part', () => {
            expect(validateEmail('@example.com')).toBe(false);
        });

        it('should reject email with spaces', () => {
            expect(validateEmail('user @example.com')).toBe(false);
        });

        it('should reject empty string', () => {
            expect(validateEmail('')).toBe(false);
        });

        it('should reject email without domain extension', () => {
            expect(validateEmail('user@example')).toBe(false);
        });

        it('should reject multiple @ symbols', () => {
            expect(validateEmail('user@@example.com')).toBe(false);
        });

        it('should reject email with special characters in local part', () => {
            expect(validateEmail('user#name@example.com')).toBe(false);
        });

        it('should validate email with subdomain', () => {
            expect(validateEmail('user@mail.example.com')).toBe(true);
        });
    });
});
