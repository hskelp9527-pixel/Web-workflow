// 表单验证工具
import { RegisterRequest } from '../types';

// 用户名验证：字母数字8位
export const validateUsername = (username: string): boolean => {
  const regex = /^[a-zA-Z0-9]{8}$/;
  return regex.test(username);
};

// 密码验证：最少6位
export const validatePassword = (password: string): boolean => {
  return password.length >= 6;
};

// 注册表单验证
export const validateRegisterForm = (data: RegisterRequest): { valid: boolean; errors: string[] } => {
  const errors: string[] = [];

  if (!validateUsername(data.username)) {
    errors.push('用户名必须是8位字母数字组合');
  }

  if (!validatePassword(data.password)) {
    errors.push('密码至少6位');
  }

  if (!data.name || data.name.trim() === '') {
    errors.push('姓名不能为空');
  }

  if (!data.position || data.position.trim() === '') {
    errors.push('职位不能为空');
  }

  if (!data.hospital || data.hospital.trim() === '') {
    errors.push('医院不能为空');
  }

  return {
    valid: errors.length === 0,
    errors
  };
};
