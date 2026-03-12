import { User } from '../types/user';

const STORAGE_KEY = 'doctor_users';

/**
 * Mock存储服务
 * 使用LocalStorage存储用户数据
 */
export class MockStorageService {
  /**
   * 获取所有用户
   */
  private getUsers(): User[] {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  }

  /**
   * 保存用户列表
   */
  private saveUsers(users: User[]): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
  }

  /**
   * 保存用户
   */
  saveUser(user: User): void {
    const users = this.getUsers();
    users.push(user);
    this.saveUsers(users);
  }

  /**
   * 根据用户名获取用户
   */
  getUser(username: string): User | null {
    const users = this.getUsers();
    return users.find(u => u.username === username) || null;
  }

  /**
   * 检查用户名是否已存在
   */
  usernameExists(username: string): boolean {
    return this.getUser(username) !== null;
  }

  /**
   * 验证用户名和密码
   */
  validateUser(username: string, password: string): User | null {
    const user = this.getUser(username);
    if (user && user.password === password) {
      return user;
    }
    return null;
  }

  /**
   * 清空所有用户（测试用）
   */
  clearAll(): void {
    localStorage.removeItem(STORAGE_KEY);
  }
}

// 导出单例
export const mockStorage = new MockStorageService();
