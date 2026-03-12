import React from 'react';
import { Card } from 'antd';
import { RegisterForm } from '../components/RegisterForm';
import './Register.css';

/**
 * 注册页面
 */
export const RegisterPage: React.FC = () => {
  return (
    <div className="register-page">
      <div className="register-container">
        <Card className="register-card" title="医生注册">
          <RegisterForm />
        </Card>
      </div>
    </div>
  );
};
