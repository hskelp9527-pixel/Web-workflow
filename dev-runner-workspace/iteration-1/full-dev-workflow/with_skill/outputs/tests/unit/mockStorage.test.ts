import { describe, it, expect, beforeEach } from 'vitest';
import { mockStorage } from '../../src/services/mockStorage';
import { User } from '../../src/types/user';

describe('MockStorageService', () => {
  beforeEach(() => {
    mockStorage.clearAll();
  });

  describe('saveUser', () => {
    it('should save user to localStorage', () => {
      const user: User = {
        username: 'doctor123',
        password: 'pass123',
        name: '张医生',
        position: '主治医师',
        hospital: '北京医院',
      };

      mockStorage.saveUser(user);

      const saved = mockStorage.getUser('doctor123');
      expect(saved).toEqual(user);
    });

    it('should save multiple users', () => {
      const user1: User = {
        username: 'doctor123',
        password: 'pass123',
        name: '张医生',
        position: '主治医师',
        hospital: '北京医院',
      };

      const user2: User = {
        username: 'doctor456',
        password: 'pass456',
        name: '李医生',
        position: '副主任医师',
        hospital: '上海医院',
      };

      mockStorage.saveUser(user1);
      mockStorage.saveUser(user2);

      expect(mockStorage.getUser('doctor123')).toEqual(user1);
      expect(mockStorage.getUser('doctor456')).toEqual(user2);
    });
  });

  describe('getUser', () => {
    it('should get user by username', () => {
      const user: User = {
        username: 'doctor123',
        password: 'pass123',
        name: '张医生',
        position: '主治医师',
        hospital: '北京医院',
      };

      mockStorage.saveUser(user);
      const found = mockStorage.getUser('doctor123');

      expect(found).toEqual(user);
    });

    it('should return null if user not found', () => {
      const found = mockStorage.getUser('nonexistent');

      expect(found).toBeNull();
    });
  });

  describe('usernameExists', () => {
    it('should return true when username exists', () => {
      const user: User = {
        username: 'doctor123',
        password: 'pass123',
        name: '张医生',
        position: '主治医师',
        hospital: '北京医院',
      };

      mockStorage.saveUser(user);

      expect(mockStorage.usernameExists('doctor123')).toBe(true);
    });

    it('should return false when username does not exist', () => {
      expect(mockStorage.usernameExists('nonexistent')).toBe(false);
    });
  });

  describe('validateUser', () => {
    it('should return user when credentials are correct', () => {
      const user: User = {
        username: 'doctor123',
        password: 'pass123',
        name: '张医生',
        position: '主治医师',
        hospital: '北京医院',
      };

      mockStorage.saveUser(user);
      const validated = mockStorage.validateUser('doctor123', 'pass123');

      expect(validated).toEqual(user);
    });

    it('should return null when credentials are wrong', () => {
      const user: User = {
        username: 'doctor123',
        password: 'pass123',
        name: '张医生',
        position: '主治医师',
        hospital: '北京医院',
      };

      mockStorage.saveUser(user);
      const validated = mockStorage.validateUser('doctor123', 'wrongpass');

      expect(validated).toBeNull();
    });

    it('should return null when user does not exist', () => {
      const validated = mockStorage.validateUser('nonexistent', 'pass123');

      expect(validated).toBeNull();
    });
  });

  describe('clearAll', () => {
    it('should clear all users', () => {
      const user: User = {
        username: 'doctor123',
        password: 'pass123',
        name: '张医生',
        position: '主治医师',
        hospital: '北京医院',
      };

      mockStorage.saveUser(user);
      mockStorage.clearAll();

      expect(mockStorage.getUser('doctor123')).toBeNull();
    });
  });
});
