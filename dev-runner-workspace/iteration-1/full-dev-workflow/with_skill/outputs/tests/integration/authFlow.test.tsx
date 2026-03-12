import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BrowserRouter } from 'react-router-dom';
import { authService } from '../../src/services/authService';
import { mockStorage } from '../../src/services/mockStorage';
import { LoginPage } from '../../src/pages/Login';
import { RegisterPage } from '../../src/pages/Register';
import { WorkbenchPage } from '../../src/pages/Workbench';

const renderWithRouter = (component: React.ReactElement) => {
  return render(<BrowserRouter>{component}</BrowserRouter>);
};

describe('Authentication Flow Integration Tests', () => {
  beforeEach(() => {
    mockStorage.clearAll();
    localStorage.clear();
  });

  describe('Registration Flow', () => {
    it('should complete registration flow successfully', async () => {
      renderWithRouter(<RegisterPage />);

      // 填写表单
      const usernameInput = screen.getByPlaceholderText(/用户名/);
      const passwordInput = screen.getByPlaceholderText(/^密码/);
      const confirmPasswordInput = screen.getByPlaceholderText(/再次输入密码/);
      const nameInput = screen.getByPlaceholderText(/请输入姓名/);
      const positionInput = screen.getAllByPlaceholderText(/请输入职位/)[0];
      const hospitalInput = screen.getByPlaceholderText(/请输入医院/);
      const submitButton = screen.getByRole('button', { name: /立即注册/ });

      await userEvent.type(usernameInput, 'doctor123');
      await userEvent.type(passwordInput, 'pass123');
      await userEvent.type(confirmPasswordInput, 'pass123');
      await userEvent.type(nameInput, '张医生');
      await userEvent.type(positionInput, '主治医师');
      await userEvent.type(hospitalInput, '北京医院');

      // 提交表单
      await userEvent.click(submitButton);

      // 验证用户已保存
      expect(mockStorage.usernameExists('doctor123')).toBe(true);
    });

    it('should validate username format', async () => {
      renderWithRouter(<RegisterPage />);

      const usernameInput = screen.getByPlaceholderText(/用户名/);
      const passwordInput = screen.getByPlaceholderText(/^密码/);
      const confirmPasswordInput = screen.getByPlaceholderText(/再次输入密码/);
      const nameInput = screen.getByPlaceholderText(/请输入姓名/);
      const positionInput = screen.getAllByPlaceholderText(/请输入职位/)[0];
      const hospitalInput = screen.getByPlaceholderText(/请输入医院/);
      const submitButton = screen.getByRole('button', { name: /立即注册/ });

      // 用户名少于8位
      await userEvent.type(usernameInput, 'doc');
      await userEvent.type(passwordInput, 'pass123');
      await userEvent.type(confirmPasswordInput, 'pass123');
      await userEvent.type(nameInput, '张医生');
      await userEvent.type(positionInput, '主治医师');
      await userEvent.type(hospitalInput, '北京医院');

      await userEvent.click(submitButton);

      // 应该显示验证错误
      await waitFor(() => {
        expect(screen.getByText(/至少8位/)).toBeInTheDocument();
      });
    });

    it('should navigate to login page when clicking login link', async () => {
      renderWithRouter(<RegisterPage />);

      const loginLink = screen.getByRole('link', { name: /立即登录/ });

      expect(loginLink).toBeInTheDocument();
      expect(loginLink).toHaveAttribute('href', '/login');
    });
  });

  describe('Login Flow', () => {
    beforeEach(() => {
      // 先注册一个用户
      authService.register({
        username: 'doctor123',
        password: 'pass123',
        name: '张医生',
        position: '主治医师',
        hospital: '北京医院',
      });
    });

    it('should complete login flow successfully', async () => {
      renderWithRouter(<LoginPage />);

      const usernameInput = screen.getByPlaceholderText(/用户名/);
      const passwordInput = screen.getByPlaceholderText(/密码/);
      const submitButton = screen.getByRole('button', { name: /登录/ });

      await userEvent.type(usernameInput, 'doctor123');
      await userEvent.type(passwordInput, 'pass123');

      await userEvent.click(submitButton);

      // 验证登录成功
      await waitFor(() => {
        expect(authService.getCurrentUser()).toBeDefined();
      });
    });

    it('should show error message with wrong credentials', async () => {
      renderWithRouter(<LoginPage />);

      const usernameInput = screen.getByPlaceholderText(/用户名/);
      const passwordInput = screen.getByPlaceholderText(/密码/);
      const submitButton = screen.getByRole('button', { name: /登录/ });

      await userEvent.type(usernameInput, 'doctor123');
      await userEvent.type(passwordInput, 'wrongpass');

      await userEvent.click(submitButton);

      // 应该显示错误消息
      await waitFor(() => {
        expect(screen.getByText(/用户名或密码错误/)).toBeInTheDocument();
      });
    });

    it('should save remember me to localStorage', async () => {
      renderWithRouter(<LoginPage />);

      const usernameInput = screen.getByPlaceholderText(/用户名/);
      const passwordInput = screen.getByPlaceholderText(/密码/);
      const rememberMeCheckbox = screen.getByRole('checkbox', { name: /记住我/ });
      const submitButton = screen.getByRole('button', { name: /登录/ });

      await userEvent.type(usernameInput, 'doctor123');
      await userEvent.type(passwordInput, 'pass123');
      await userEvent.click(rememberMeCheckbox);

      await userEvent.click(submitButton);

      await waitFor(() => {
        const remembered = localStorage.getItem('doctor_remember_me');
        expect(remembered).toBeDefined();
      });
    });

    it('should navigate to register page when clicking register link', async () => {
      renderWithRouter(<LoginPage />);

      const registerLink = screen.getByRole('link', { name: /注册账号/ });

      expect(registerLink).toBeInTheDocument();
      expect(registerLink).toHaveAttribute('href', '/register');
    });
  });

  describe('Workbench Page', () => {
    beforeEach(() => {
      // 登录用户
      authService.register({
        username: 'doctor123',
        password: 'pass123',
        name: '张医生',
        position: '主治医师',
        hospital: '北京医院',
      });
      authService.login({
        username: 'doctor123',
        password: 'pass123',
      });
    });

    it('should render workbench with user info', () => {
      renderWithRouter(<WorkbenchPage />);

      expect(screen.getByText(/医生端工作台/)).toBeInTheDocument();
      expect(screen.getByText(/欢迎回来/)).toBeInTheDocument();
      expect(screen.getByText(/doctor123/)).toBeInTheDocument();
      expect(screen.getByText(/张医生/)).toBeInTheDocument();
    });

    it('should have logout button', () => {
      renderWithRouter(<WorkbenchPage />);

      const logoutButton = screen.getByRole('button', { name: /退出登录/ });
      expect(logoutButton).toBeInTheDocument();
    });
  });
});
