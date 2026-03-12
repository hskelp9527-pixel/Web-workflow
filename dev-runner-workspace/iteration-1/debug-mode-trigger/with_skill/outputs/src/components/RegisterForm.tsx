// 注册组件
import React, { useState } from 'react';
import { register as registerService } from '../services/authService';
import { validateRegisterForm } from '../utils/validation';
import { useNavigate } from 'react-router-dom';

interface RegisterFormProps {
  onSwitchToLogin: () => void;
}

export const RegisterForm: React.FC<RegisterFormProps> = ({ onSwitchToLogin }) => {
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    name: '',
    position: '',
    hospital: ''
  });

  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();

    // 验证表单
    const validation = validateRegisterForm(formData);
    if (!validation.valid) {
      alert(validation.errors.join('\n'));
      return;
    }

    // 注册
    const success = registerService(formData);
    if (!success) {
      alert('用户名已存在');
      return;
    }

    alert('注册成功');
    onSwitchToLogin();
  };

  return (
    <div className="register-form">
      <h2>注册</h2>
      <form onSubmit={handleRegister}>
        <div className="form-group">
          <label>用户名（字母数字8位）</label>
          <input
            type="text"
            name="username"
            value={formData.username}
            onChange={handleChange}
            placeholder="请输入用户名"
          />
        </div>
        <div className="form-group">
          <label>密码（至少6位）</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="请输入密码"
          />
        </div>
        <div className="form-group">
          <label>姓名</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="请输入姓名"
          />
        </div>
        <div className="form-group">
          <label>职位</label>
          <input
            type="text"
            name="position"
            value={formData.position}
            onChange={handleChange}
            placeholder="请输入职位"
          />
        </div>
        <div className="form-group">
          <label>医院</label>
          <input
            type="text"
            name="hospital"
            value={formData.hospital}
            onChange={handleChange}
            placeholder="请输入医院"
          />
        </div>
        <button type="submit">注册</button>
      </form>
      <p className="switch-link">
        已有账号？<span onClick={onSwitchToLogin}>去登录</span>
      </p>
    </div>
  );
};
