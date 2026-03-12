// 用户类型定义
export interface User {
  id: string;
  username: string;
  password: string;
  name: string;
  position: string;
  hospital: string;
  bio?: string;
  createdAt: string;
}

// 登录表单
export interface LoginForm {
  username: string;
  password: string;
  rememberMe: boolean;
}

// 注册表单
export interface RegisterForm {
  username: string;
  password: string;
  name: string;
  position: string;
  hospital: string;
  bio?: string;
}

// 记住我数据
export interface RememberMeData {
  username: string;
  timestamp: number;
}
