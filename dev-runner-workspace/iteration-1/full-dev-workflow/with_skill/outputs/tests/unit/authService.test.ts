import { describe, it, expect, beforeEach } from 'vitest';
import { authService } from '../../src/services/authService';
import { mockStorage } from '../../src/services/mockStorage';
import { User, RegisterRequest, LoginRequest } from '../../src/types/user';

describe('AuthService', () => {
  beforeEach(() => {
    // 清空存储
    mockStorage.clearAll();
    localStorage.clear();
  });

  describe('register', () => {
    it('should register user with valid data', () => {
      const data: RegisterRequest = {
        username: 'doctor123',
        password: 'pass123',
        name: '张医生',
        position: '主治医师',
        hospital: '北京医院',
      };

      const result = authService.register(data);

      expect(result.success).toBe(true);
      expect(result.message).toBe('注册成功');
      expect(result.user).toBeDefined();
      expect(result.user?.username).toBe('doctor123');
    });

    it('should throw error when username is too short', () => {
      const data: RegisterRequest = {
        username: 'doc',
        password: 'pass123',
        name: '张医生',
        position: '主治医师',
        hospital: '北京医院',
      };

      const result = authService.register(data);

      expect(result.success).toBe(false);
      expect(result.message).toContain('至少8位');
    });

    it('should throw error when username contains invalid characters', () => {
      const data: RegisterRequest = {
        username: 'doctor@123',
        password: 'pass123',
        name: '张医生',
        position: '主治医师',
        hospital: '北京医院',
      };

      const result = authService.register(data);

      expect(result.success).toBe(false);
      expect(result.message).toContain('字母和数字');
    });

    it('should throw error when password is too short', () => {
      const data: RegisterRequest = {
        username: 'doctor123',
        password: '123',
        name: '张医生',
        position: '主治医师',
        hospital: '北京医院',
      };

      const result = authService.register(data);

      expect(result.success).toBe(false);
      expect(result.message).toContain('至少6位');
    });

    it('should throw error when name is missing', () => {
      const data: RegisterRequest = {
        username: 'doctor123',
        password: 'pass123',
        name: '',
        position: '主治医师',
        hospital: '北京医院',
      };

      const result = authService.register(data);

      expect(result.success).toBe(false);
      expect(result.message).toContain('姓名');
    });

    it('should throw error when position is missing', () => {
      const data: RegisterRequest = {
        username: 'doctor123',
        password: 'pass123',
        name: '张医生',
        position: '',
        hospital: '北京医院',
      };

      const result = authService.register(data);

      expect(result.success).toBe(false);
      expect(result.message).toContain('职位');
    });

    it('should throw error when hospital is missing', () => {
      const data: RegisterRequest = {
        username: 'doctor123',
        password: 'pass123',
        name: '张医生',
        position: '主治医师',
        hospital: '',
      };

      const result = authService.register(data);

      expect(result.success).toBe(false);
      expect(result.message).toContain('医院');
    });

    it('should allow optional bio field', () => {
      const data: RegisterRequest = {
        username: 'doctor123',
        password: 'pass123',
        name: '张医生',
        position: '主治医师',
        hospital: '北京医院',
        bio: '这是简介',
      };

      const result = authService.register(data);

      expect(result.success).toBe(true);
      expect(result.user?.bio).toBe('这是简介');
    });

    it('should register successfully without bio', () => {
      const data: RegisterRequest = {
        username: 'doctor123',
        password: 'pass123',
        name: '张医生',
        position: '主治医师',
        hospital: '北京医院',
      };

      const result = authService.register(data);

      expect(result.success).toBe(true);
    });

    it('should throw error when username already exists', () => {
      const data: RegisterRequest = {
        username: 'doctor123',
        password: 'pass123',
        name: '张医生',
        position: '主治医师',
        hospital: '北京医院',
      };

      authService.register(data);
      const result = authService.register(data);

      expect(result.success).toBe(false);
      expect(result.message).toBe('用户名已存在');
    });
  });

  describe('login', () => {
    beforeEach(() => {
      const userData: RegisterRequest = {
        username: 'doctor123',
        password: 'pass123',
        name: '张医生',
        position: '主治医师',
        hospital: '北京医院',
      };
      authService.register(userData);
    });

    it('should login with correct credentials', () => {
      const data: LoginRequest = {
        username: 'doctor123',
        password: 'pass123',
      };

      const result = authService.login(data);

      expect(result.success).toBe(true);
      expect(result.message).toBe('登录成功');
      expect(result.user).toBeDefined();
      expect(result.user?.username).toBe('doctor123');
    });

    it('should not return password in user data', () => {
      const data: LoginRequest = {
        username: 'doctor123',
        password: 'pass123',
      };

      const result = authService.login(data);

      expect(result.success).toBe(true);
      expect(result.user).toBeDefined();
      expect('password' in result.user!).toBe(false);
    });

    it('should throw error with wrong password', () => {
      const data: LoginRequest = {
        username: 'doctor123',
        password: 'wrongpass',
      };

      const result = authService.login(data);

      expect(result.success).toBe(false);
      expect(result.message).toBe('用户名或密码错误');
    });

    it('should throw error with non-existent username', () => {
      const data: LoginRequest = {
        username: 'nonexistent',
        password: 'pass123',
      };

      const result = authService.login(data);

      expect(result.success).toBe(false);
      expect(result.message).toBe('用户名或密码错误');
    });

    it('should throw error when username is empty', () => {
      const data: LoginRequest = {
        username: '',
        password: 'pass123',
      };

      const result = authService.login(data);

      expect(result.success).toBe(false);
      expect(result.message).toBe('请输入用户名');
    });

    it('should throw error when password is empty', () => {
      const data: LoginRequest = {
        username: 'doctor123',
        password: '',
      };

      const result = authService.login(data);

      expect(result.success).toBe(false);
      expect(result.message).toBe('请输入密码');
    });

    it('should save remember me to localStorage', () => {
      const data: LoginRequest = {
        username: 'doctor123',
        password: 'pass123',
        rememberMe: true,
      };

      authService.login(data);

      const remembered = localStorage.getItem('doctor_remember_me');
      expect(remembered).toBeDefined();
      const parsed = JSON.parse(remembered!);
      expect(parsed.username).toBe('doctor123');
    });

    it('should not save remember me when false', () => {
      const data: LoginRequest = {
        username: 'doctor123',
        password: 'pass123',
        rememberMe: false,
      };

      authService.login(data);

      const remembered = localStorage.getItem('doctor_remember_me');
      expect(remembered).toBeNull();
    });

    it('should get remembered username', () => {
      const data: LoginRequest = {
        username: 'doctor123',
        password: 'pass123',
        rememberMe: true,
      };

      authService.login(data);
      const rememberedUsername = authService.getRememberedUsername();

      expect(rememberedUsername).toBe('doctor123');
    });
  });

  describe('logout', () => {
    it('should clear remember me data', () => {
      localStorage.setItem('doctor_remember_me', JSON.stringify({ username: 'test' }));

      authService.logout();

      const remembered = localStorage.getItem('doctor_remember_me');
      expect(remembered).toBeNull();
    });
  });

  describe('getCurrentUser and saveCurrentUser', () => {
    it('should save and get current user', () => {
      const user: User = {
        username: 'doctor123',
        password: 'pass123',
        name: '张医生',
        position: '主治医师',
        hospital: '北京医院',
      };

      authService.saveCurrentUser(user);
      const currentUser = authService.getCurrentUser();

      expect(currentUser).toEqual(user);
    });

    it('should return null when no current user', () => {
      const currentUser = authService.getCurrentUser();

      expect(currentUser).toBeNull();
    });
  });
});
