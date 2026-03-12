import { User, LoginRequest, RegisterRequest, AuthResponse, ValidationError } from '../types/user';
import { mockStorage } from './mockStorage';

const REMEMBER_ME_KEY = 'doctor_remember_me';

/**
 * 验证规则常量
 */
const VALIDATION = {
  USERNAME_MIN_LENGTH: 8,
  PASSWORD_MIN_LENGTH: 6,
  USERNAME_PATTERN: /^[a-zA-Z0-9]+$/,
} as const;

/**
 * 认证服务
 */
export class AuthService {
  /**
   * 验证用户名格式
   * 字母数字，最少8位
   */
  private validateUsername(username: string): ValidationError | null {
    if (!username) {
      return { field: 'username', message: '用户名不能为空' };
    }
    if (username.length < VALIDATION.USERNAME_MIN_LENGTH) {
      return { field: 'username', message: `用户名至少${VALIDATION.USERNAME_MIN_LENGTH}位` };
    }
    if (!VALIDATION.USERNAME_PATTERN.test(username)) {
      return { field: 'username', message: '用户名只能包含字母和数字' };
    }
    return null;
  }

  /**
   * 验证密码格式
   * 不少于6位
   */
  private validatePassword(password: string): ValidationError | null {
    if (!password) {
      return { field: 'password', message: '密码不能为空' };
    }
    if (password.length < VALIDATION.PASSWORD_MIN_LENGTH) {
      return { field: 'password', message: `密码至少${VALIDATION.PASSWORD_MIN_LENGTH}位` };
    }
    return null;
  }

  /**
   * 验证注册必填字段
   */
  private validateRequiredFields(data: RegisterRequest): ValidationError[] {
    const errors: ValidationError[] = [];

    if (!data.name?.trim()) {
      errors.push({ field: 'name', message: '姓名不能为空' });
    }
    if (!data.position?.trim()) {
      errors.push({ field: 'position', message: '职位不能为空' });
    }
    if (!data.hospital?.trim()) {
      errors.push({ field: 'hospital', message: '医院不能为空' });
    }

    return errors;
  }

  /**
   * 注册
   */
  register(data: RegisterRequest): AuthResponse {
    // 验证用户名
    const usernameError = this.validateUsername(data.username);
    if (usernameError) {
      return { success: false, message: usernameError.message };
    }

    // 验证密码
    const passwordError = this.validatePassword(data.password);
    if (passwordError) {
      return { success: false, message: passwordError.message };
    }

    // 验证必填字段
    const requiredErrors = this.validateRequiredFields(data);
    if (requiredErrors.length > 0) {
      return { success: false, message: requiredErrors[0].message };
    }

    // 检查用户名是否已存在
    if (mockStorage.usernameExists(data.username)) {
      return { success: false, message: '用户名已存在' };
    }

    // 创建用户
    const user: User = {
      username: data.username,
      password: data.password,
      name: data.name.trim(),
      position: data.position.trim(),
      hospital: data.hospital.trim(),
      bio: data.bio?.trim() || '',
    };

    // 保存用户
    mockStorage.saveUser(user);

    return { success: true, message: '注册成功', user };
  }

  /**
   * 登录
   */
  login(data: LoginRequest): AuthResponse {
    if (!data.username) {
      return { success: false, message: '请输入用户名' };
    }
    if (!data.password) {
      return { success: false, message: '请输入密码' };
    }

    const user = mockStorage.validateUser(data.username, data.password);

    if (user) {
      // 保存记住我选项
      if (data.rememberMe) {
        localStorage.setItem(REMEMBER_ME_KEY, JSON.stringify({
          username: data.username,
          timestamp: Date.now(),
        }));
      } else {
        localStorage.removeItem(REMEMBER_ME_KEY);
      }

      // 返回用户信息（不包含密码）
      const { password: _, ...safeUser } = user;
      return { success: true, message: '登录成功', user: safeUser as User };
    }

    return { success: false, message: '用户名或密码错误' };
  }

  /**
   * 获取记住我的用户名
   */
  getRememberedUsername(): string | null {
    const data = localStorage.getItem(REMEMBER_ME_KEY);
    if (data) {
      try {
        const parsed = JSON.parse(data);
        return parsed.username || null;
      } catch {
        return null;
      }
    }
    return null;
  }

  /**
   * 登出
   */
  logout(): void {
    localStorage.removeItem(REMEMBER_ME_KEY);
  }

  /**
   * 获取当前登录用户
   */
  getCurrentUser(): User | null {
    const userData = localStorage.getItem('doctor_current_user');
    if (userData) {
      try {
        return JSON.parse(userData);
      } catch {
        return null;
      }
    }
    return null;
  }

  /**
   * 保存当前登录用户
   */
  saveCurrentUser(user: User): void {
    localStorage.setItem('doctor_current_user', JSON.stringify(user));
  }
}

// 导出单例
export const authService = new AuthService();
