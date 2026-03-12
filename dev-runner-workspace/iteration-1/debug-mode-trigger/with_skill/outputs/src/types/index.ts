// 类型定义
export interface User {
  username: string;
  password: string;
  name: string;
  position: string;
  hospital: string;
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface RegisterRequest extends User {
  confirmPassword?: string;
}
