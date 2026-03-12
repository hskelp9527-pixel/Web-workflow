// 存储键常量
export const STORAGE_KEYS = {
  USERS: 'pet_consultation_users',
  REMEMBER_ME: 'pet_consultation_remember',
  CURRENT_USER: 'pet_consultation_current_user'
} as const;

// 默认测试用户
export const DEFAULT_USERS = [
  {
    id: '1',
    username: 'doctor1234',
    password: '123456',
    name: '张医生',
    position: '主治医师',
    hospital: '爱心宠物医院',
    bio: '从事宠物医疗10年',
    createdAt: new Date().toISOString()
  }
];

// 初始化默认用户数据
export function initDefaultUsers(): void {
  const existingUsers = localStorage.getItem(STORAGE_KEYS.USERS);
  if (!existingUsers) {
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(DEFAULT_USERS));
  }
}

// localStorage 操作
export const storage = {
  // 获取用户列表
  getUsers() {
    const users = localStorage.getItem(STORAGE_KEYS.USERS);
    return users ? JSON.parse(users) : [];
  },

  // 保存用户列表
  saveUsers(users: unknown[]): void {
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
  },

  // 根据用户名查找用户
  findUserByUsername(username: string) {
    const users = this.getUsers();
    return users.find((u: { username: string }) => u.username === username);
  },

  // 添加新用户
  addUser(user: unknown): void {
    const users = this.getUsers();
    users.push(user);
    this.saveUsers(users);
  },

  // 保存记住我信息
  setRememberMe(username: string): void {
    localStorage.setItem(
      STORAGE_KEYS.REMEMBER_ME,
      JSON.stringify({
        username,
        timestamp: Date.now()
      })
    );
  },

  // 获取记住我信息
  getRememberMe() {
    const data = localStorage.getItem(STORAGE_KEYS.REMEMBER_ME);
    return data ? JSON.parse(data) : null;
  },

  // 清除记住我信息
  clearRememberMe(): void {
    localStorage.removeItem(STORAGE_KEYS.REMEMBER_ME);
  },

  // 保存当前登录用户
  setCurrentUser(user: unknown): void {
    sessionStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
  },

  // 获取当前登录用户
  getCurrentUser() {
    const user = sessionStorage.getItem(STORAGE_KEYS.CURRENT_USER);
    return user ? JSON.parse(user) : null;
  },

  // 清除当前登录用户
  clearCurrentUser(): void {
    sessionStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
  },

  // 检查用户名是否存在
  usernameExists(username: string): boolean {
    return !!this.findUserByUsername(username);
  }
};

// 初始化
initDefaultUsers();
