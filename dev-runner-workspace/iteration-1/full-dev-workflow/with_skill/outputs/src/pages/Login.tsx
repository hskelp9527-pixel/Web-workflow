import React from 'react';
import { Card } from 'antd';
import { LoginForm } from '../components/LoginForm';
import './Login.css';

/**
 * 登录页面
 */
export const LoginPage: React.FC = () => {
  return (
    <div className="login-page">
      <div className="login-container">
        <Card className="login-card" title="医生端登录">
          <LoginForm />
        </Card>
      </div>
    </div>
  );
};
