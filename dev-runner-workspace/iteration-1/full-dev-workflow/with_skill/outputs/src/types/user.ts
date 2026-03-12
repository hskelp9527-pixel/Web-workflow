/**
 * 用户类型定义
 */
export interface User {
  username: string;
  password: string;
  name: string;
  position: string;
  hospital: string;
  bio?: string;
}

/**
 * 登录请求类型
 */
export interface LoginRequest {
  username: string;
  password: string;
  rememberMe?: boolean;
}

/**
 * 注册请求类型
 */
export interface RegisterRequest {
  username: string;
  password: string;
  name: string;
  position: string;
  hospital: string;
  bio?: string;
}

/**
 * 认证响应类型
 */
export interface AuthResponse {
  success: boolean;
  message?: string;
  user?: User;
}

/**
 * 用户名验证错误类型
 */
export interface ValidationError {
  field: string;
  message: string;
}
