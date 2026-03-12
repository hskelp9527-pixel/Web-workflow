// LoginForm 登录验证测试用例
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { LoginForm } from '../../src/components/LoginForm';
import * as authService from '../../src/services/authService';

// Mock authService
vi.mock('../../src/services/authService');
// Mock useNavigate
const mockedNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: () => mockedNavigate,
  };
});

const renderLoginForm = () => {
  render(
    <BrowserRouter>
      <LoginForm onSwitchToRegister={vi.fn()} />
    </BrowserRouter>
  );
};

describe('LoginForm', () => {
  beforeEach(() => {
    mockedNavigate.mockClear();
  });

  describe('登录验证', () => {
    it('should show error message when username or password is incorrect', async () => {
      // given: 错误的用户名或密码，loginService返回false
      vi.mocked(authService.login).mockReturnValue(false);

      renderLoginForm();

      const usernameInput = screen.getByPlaceholderText('请输入用户名');
      const passwordInput = screen.getByPlaceholderText('请输入密码');
      const loginButton = screen.getByText('登录');

      // when: 输入错误的用户名密码并点击登录
      fireEvent.change(usernameInput, { target: { value: 'wronguser' } });
      fireEvent.change(passwordInput, { target: { value: 'wrongpass' } });
      fireEvent.click(loginButton);

      // then: 显示错误弹窗，不跳转到工作台
      await waitFor(() => {
        expect(screen.getByText('用户名或密码错误')).toBeInTheDocument();
      });
      expect(mockedNavigate).not.toHaveBeenCalledWith('/workspace');
    });

    it('should navigate to workspace when credentials are correct', async () => {
      // given: 正确的用户名和密码，loginService返回true
      vi.mocked(authService.login).mockReturnValue(true);

      renderLoginForm();

      const usernameInput = screen.getByPlaceholderText('请输入用户名');
      const passwordInput = screen.getByPlaceholderText('请输入密码');
      const loginButton = screen.getByText('登录');

      // when: 输入正确的用户名密码并点击登录
      fireEvent.change(usernameInput, { target: { value: 'testuser01' } });
      fireEvent.change(passwordInput, { target: { value: 'password' } });
      fireEvent.click(loginButton);

      // then: 跳转到工作台，没有错误提示
      await waitFor(() => {
        expect(mockedNavigate).toHaveBeenCalledWith('/workspace');
      });
      expect(screen.queryByText('用户名或密码错误')).not.toBeInTheDocument();
    });

    it('should clear error message when user inputs new data', async () => {
      // given: 登录失败，显示错误提示
      vi.mocked(authService.login).mockReturnValue(false);

      renderLoginForm();

      const usernameInput = screen.getByPlaceholderText('请输入用户名');
      const passwordInput = screen.getByPlaceholderText('请输入密码');
      const loginButton = screen.getByText('登录');

      fireEvent.change(usernameInput, { target: { value: 'wronguser' } });
      fireEvent.change(passwordInput, { target: { value: 'wrongpass' } });
      fireEvent.click(loginButton);

      await waitFor(() => {
        expect(screen.getByText('用户名或密码错误')).toBeInTheDocument();
      });

      // when: 用户开始输入新数据
      fireEvent.change(usernameInput, { target: { value: 'newuser' } });

      // then: 错误提示消失
      await waitFor(() => {
        expect(screen.queryByText('用户名或密码错误')).not.toBeInTheDocument();
      });
    });
  });
});
