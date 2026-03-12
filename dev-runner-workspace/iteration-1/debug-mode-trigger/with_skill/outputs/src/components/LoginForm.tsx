// 登录组件 - 修复后的版本
import React, { useState } from 'react';
import { login as loginService } from '../services/authService';
import { useNavigate } from 'react-router-dom';

interface LoginFormProps {
  onSwitchToRegister: () => void;
}

export const LoginForm: React.FC<LoginFormProps> = ({ onSwitchToRegister }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    // 验证用户名和密码
    const success = loginService({ username, password });

    if (success) {
      // 登录成功，跳转到工作台
      navigate('/workspace');
    } else {
      // 登录失败，显示错误提示
      setErrorMessage('用户名或密码错误');
    }
  };

  // 清除错误提示
  const handleInputChange = (setter: React.Dispatch<React.SetStateAction<string>>, value: string) => {
    setter(value);
    if (errorMessage) {
      setErrorMessage('');
    }
  };

  return (
    <div className="login-form">
      <h2>登录</h2>
      {errorMessage && (
        <div className="error-message" role="alert">
          {errorMessage}
        </div>
      )}
      <form onSubmit={handleLogin}>
        <div className="form-group">
          <label>用户名</label>
          <input
            type="text"
            value={username}
            onChange={(e) => handleInputChange(setUsername, e.target.value)}
            placeholder="请输入用户名"
          />
        </div>
        <div className="form-group">
          <label>密码</label>
          <input
            type="password"
            value={password}
            onChange={(e) => handleInputChange(setPassword, e.target.value)}
            placeholder="请输入密码"
          />
        </div>
        <button type="submit">登录</button>
      </form>
      <p className="switch-link">
        还没有账号？<span onClick={onSwitchToRegister}>去注册</span>
      </p>
    </div>
  );
};
