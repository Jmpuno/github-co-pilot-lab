import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { describe, it, expect, vi } from 'vitest';
import LoginPage from './LoginPage';

vi.mock('./Header', () => ({
    default: () => <div data-testid="header">Header</div>
}));

vi.mock('./Footer', () => ({
    default: () => <div data-testid="footer">Footer</div>
}));

vi.mock('react-router-dom', async () => {
    const actual = await vi.importActual('react-router-dom');
    return {
        ...actual,
        useNavigate: () => vi.fn()
    };
});

describe('LoginPage', () => {
    it('should render login heading', () => {
        render(
            <BrowserRouter>
                <LoginPage />
            </BrowserRouter>
        );

        expect(screen.getByText('Admin Login')).toBeInTheDocument();
    });

    it('should render username input', () => {
        render(
            <BrowserRouter>
                <LoginPage />
            </BrowserRouter>
        );

        const usernameInput = screen.getByPlaceholderText('Username') as HTMLInputElement;
        expect(usernameInput).toBeInTheDocument();
    });

    it('should render password input', () => {
        render(
            <BrowserRouter>
                <LoginPage />
            </BrowserRouter>
        );

        const passwordInput = screen.getByPlaceholderText('Password') as HTMLInputElement;
        expect(passwordInput).toBeInTheDocument();
        expect(passwordInput.type).toBe('password');
    });

    it('should render login button', () => {
        render(
            <BrowserRouter>
                <LoginPage />
            </BrowserRouter>
        );

        const loginButton = screen.getByText('Login');
        expect(loginButton).toBeInTheDocument();
    });

    it('should update username input value on change', () => {
        render(
            <BrowserRouter>
                <LoginPage />
            </BrowserRouter>
        );

        const usernameInput = screen.getByPlaceholderText('Username') as HTMLInputElement;
        fireEvent.change(usernameInput, { target: { value: 'admin' } });

        expect(usernameInput.value).toBe('admin');
    });

    it('should update password input value on change', () => {
        render(
            <BrowserRouter>
                <LoginPage />
            </BrowserRouter>
        );

        const passwordInput = screen.getByPlaceholderText('Password') as HTMLInputElement;
        fireEvent.change(passwordInput, { target: { value: 'admin' } });

        expect(passwordInput.value).toBe('admin');
    });

    it('should display error message for invalid credentials', () => {
        render(
            <BrowserRouter>
                <LoginPage />
            </BrowserRouter>
        );

        const usernameInput = screen.getByPlaceholderText('Username');
        const passwordInput = screen.getByPlaceholderText('Password');
        const loginButton = screen.getByText('Login');

        fireEvent.change(usernameInput, { target: { value: 'wrong' } });
        fireEvent.change(passwordInput, { target: { value: 'wrong' } });
        fireEvent.click(loginButton);

        expect(screen.getByText('Invalid credentials')).toBeInTheDocument();
    });

    it('should clear error message on successful login attempt', () => {
        render(
            <BrowserRouter>
                <LoginPage />
            </BrowserRouter>
        );

        const usernameInput = screen.getByPlaceholderText('Username');
        const passwordInput = screen.getByPlaceholderText('Password');
        const loginButton = screen.getByText('Login');

        // First, cause an error
        fireEvent.change(usernameInput, { target: { value: 'wrong' } });
        fireEvent.change(passwordInput, { target: { value: 'wrong' } });
        fireEvent.click(loginButton);

        expect(screen.getByText('Invalid credentials')).toBeInTheDocument();

        // Now try with correct credentials
        fireEvent.change(usernameInput, { target: { value: 'admin' } });
        fireEvent.change(passwordInput, { target: { value: 'admin' } });
        fireEvent.click(loginButton);

        // Error message should be gone
        expect(screen.queryByText('Invalid credentials')).not.toBeInTheDocument();
    });

    it('should clear inputs after successful login', () => {
        render(
            <BrowserRouter>
                <LoginPage />
            </BrowserRouter>
        );

        const usernameInput = screen.getByPlaceholderText('Username') as HTMLInputElement;
        const passwordInput = screen.getByPlaceholderText('Password') as HTMLInputElement;
        const loginButton = screen.getByText('Login');

        fireEvent.change(usernameInput, { target: { value: 'admin' } });
        fireEvent.change(passwordInput, { target: { value: 'admin' } });
        fireEvent.click(loginButton);

        expect(usernameInput.value).toBe('');
        expect(passwordInput.value).toBe('');
    });

    it('should have header and footer', () => {
        render(
            <BrowserRouter>
                <LoginPage />
            </BrowserRouter>
        );

        expect(screen.getByTestId('header')).toBeInTheDocument();
        expect(screen.getByTestId('footer')).toBeInTheDocument();
    });

    it('should have username input with autoFocus', () => {
        render(
            <BrowserRouter>
                <LoginPage />
            </BrowserRouter>
        );

        const usernameInput = screen.getByPlaceholderText('Username') as HTMLInputElement;
        expect(usernameInput).toHaveFocus();
    });

    it('should only accept exact credentials admin/admin', () => {
        render(
            <BrowserRouter>
                <LoginPage />
            </BrowserRouter>
        );

        const usernameInput = screen.getByPlaceholderText('Username');
        const passwordInput = screen.getByPlaceholderText('Password');
        const loginButton = screen.getByText('Login');

        // Test case-sensitivity
        fireEvent.change(usernameInput, { target: { value: 'Admin' } });
        fireEvent.change(passwordInput, { target: { value: 'admin' } });
        fireEvent.click(loginButton);

        expect(screen.getByText('Invalid credentials')).toBeInTheDocument();
    });

    it('should handle empty credentials', () => {
        render(
            <BrowserRouter>
                <LoginPage />
            </BrowserRouter>
        );

        const loginButton = screen.getByText('Login');
        fireEvent.click(loginButton);

        expect(screen.getByText('Invalid credentials')).toBeInTheDocument();
    });

    it('should have form with flexbox styles', () => {
        const { container } = render(
            <BrowserRouter>
                <LoginPage />
            </BrowserRouter>
        );

        const form = container.querySelector('form');
        expect(form).toHaveStyle({ display: 'flex', flexDirection: 'column' });
    });
});
