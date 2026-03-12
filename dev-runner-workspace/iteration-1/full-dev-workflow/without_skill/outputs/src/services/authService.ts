import type { User, LoginForm, RegisterForm } from '../types/user';
import { storage } from '../utils/storage';

// 用户名验证：字母数字组合，最少8位
export function validateUsername(username: string): { valid: boolean; message?: string } {
  if (!username) {
    return { valid: false, message: '请输入用户名' };
  }
  const regex = /^[a-zA-Z0-9]{8,}$/;
  if (!regex.test(username)) {
    return { valid: false, message: '用户名必须是字母数字组合，最少8位' };
  }
  return { valid: true };
}

// 密码验证：不少于6位
export function validatePassword(password: string): { valid: boolean; message?: string } {
  if (!password) {
    return { valid: false, message: '请输入密码' };
  }
  if (password.length < 6) {
    return { valid: false, message: '密码不能少于6位' };
  }
  return { valid: true };
}

// 必填字段验证
export function validateRequired(value: string, fieldName: string): { valid: boolean; message?: string } {
  if (!value || value.trim() === '') {
    return { valid: false, message: `请输入${fieldName}` };
  }
  return { valid: true };
}

// 登录服务
export function login(form: LoginForm): { success: boolean; message?: string; user?: User } {
  const { username, password, rememberMe } = form;

  // 验证输入
  if (!username) {
    return { success: false, message: '请输入用户名' };
  }
  if (!password) {
    return { success: false, message: '请输入密码' };
  }

  // 查找用户
  const user = storage.findUserByUsername(username) as User | undefined;
  if (!user) {
    return { success: false, message: '用户名或密码错误' };
  }

  // 验证密码
  if (user.password !== password) {
    return { success: false, message: '用户名或密码错误' };
  }

  // 保存记住我信息
  if (rememberMe) {
    storage.setRememberMe(username);
  } else {
    storage.clearRememberMe();
  }

  // 保存当前登录用户
  const { password: _, ...safeUser } = user;
  storage.setCurrentUser(safeUser);

  return { success: true, user: safeUser };
}

// 注册服务
export function register(form: RegisterForm): { success: boolean; message?: string; user?: User } {
  const { username, password, name, position, hospital, bio } = form;

  // 验证用户名
  const usernameValidation = validateUsername(username);
  if (!usernameValidation.valid) {
    return { success: false, message: usernameValidation.message };
  }

  // 检查用户名是否已存在
  if (storage.usernameExists(username)) {
    return { success: false, message: '用户名已存在' };
  }

  // 验证密码
  const passwordValidation = validatePassword(password);
  if (!passwordValidation.valid) {
    return { success: false, message: passwordValidation.message };
  }

  // 验证姓名
  const nameValidation = validateRequired(name, '姓名');
  if (!nameValidation.valid) {
    return { success: false, message: nameValidation.message };
  }

  // 验证职位
  const positionValidation = validateRequired(position, '职位');
  if (!positionValidation.valid) {
    return { success: false, message: positionValidation.message };
  }

  // 验证医院
  const hospitalValidation = validateRequired(hospital, '医院');
  if (!hospitalValidation.valid) {
    return { success: false, message: hospitalValidation.message };
  }

  // 创建新用户
  const newUser: User = {
    id: Date.now().toString(),
    username,
    password,
    name,
    position,
    hospital,
    bio: bio || undefined,
    createdAt: new Date().toISOString()
  };

  storage.addUser(newUser);

  const { password: _, ...safeUser } = newUser;
  return { success: true, user: safeUser };
}

// 登出服务
export function logout(): void {
  storage.clearCurrentUser();
}

// 检查登录状态
export function isLoggedIn(): boolean {
  return !!storage.getCurrentUser();
}

// 获取当前用户
export function getCurrentUser() {
  return storage.getCurrentUser();
}

// 获取记住的用户名
export function getRememberedUsername(): string | null {
  const rememberMeData = storage.getRememberMe();
  return rememberMeData?.username || null;
}
