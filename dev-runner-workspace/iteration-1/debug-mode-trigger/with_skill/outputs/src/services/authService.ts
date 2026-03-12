// 认证服务 - 处理登录注册逻辑
import { User, LoginRequest, RegisterRequest } from '../types';

const STORAGE_KEY = 'medical_system_users';

// 获取所有用户
export const getAllUsers = (): User[] => {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
};

// 保存用户
export const saveUser = (user: User): void => {
  const users = getAllUsers();
  users.push(user);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
};

// 查找用户
export const findUser = (username: string): User | undefined => {
  const users = getAllUsers();
  return users.find(u => u.username === username);
};

// 注册
export const register = (data: RegisterRequest): boolean => {
  // 检查用户名是否已存在
  if (findUser(data.username)) {
    return false;
  }
  saveUser(data as User);
  return true;
};

// 登录
export const login = (data: LoginRequest): boolean => {
  const user = findUser(data.username);
  if (!user) {
    return false;
  }
  return user.password === data.password;
};
