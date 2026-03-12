import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Form, Input, Button, Card, message } from 'antd';
import { UserOutlined, LockOutlined, MailOutlined } from '@ant-design/icons';
import type { RegisterForm } from '../types/user';
import { register } from '../services/authService';

const RegisterPage: React.FC = () => {
  const navigate = useNavigate();
  const [form] = Form.useForm<RegisterForm>();

  const handleSubmit = (values: RegisterForm) => {
    const result = register(values);

    if (result.success) {
      message.success('注册成功！请登录');
      navigate('/login');
    } else {
      message.error(result.message || '注册失败');
    }
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        padding: '20px'
      }}
    >
      <Card
        style={{
          width: '100%',
          maxWidth: 450,
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
          borderRadius: '12px'
        }}
        title={
          <div style={{ textAlign: 'center', fontSize: '20px', fontWeight: 'bold' }}>
            注册医生账号
          </div>
        }
      >
        <Form
          form={form}
          name="register"
          onFinish={handleSubmit}
          size="large"
          layout="vertical"
        >
          <Form.Item
            label="用户名"
            name="username"
            rules={[
              { required: true, message: '请输入用户名' },
              {
                pattern: /^[a-zA-Z0-9]{8,}$/,
                message: '用户名必须是字母数字组合，最少8位'
              }
            ]}
          >
            <Input
              prefix={<UserOutlined />}
              placeholder="请输入用户名（字母数字，8位以上）"
              autoComplete="username"
            />
          </Form.Item>

          <Form.Item
            label="密码"
            name="password"
            rules={[
              { required: true, message: '请输入密码' },
              { min: 6, message: '密码不能少于6位' }
            ]}
          >
            <Input.Password
              prefix={<LockOutlined />}
              placeholder="请输入密码（不少于6位）"
              autoComplete="new-password"
            />
          </Form.Item>

          <Form.Item
            label="姓名"
            name="name"
            rules={[{ required: true, message: '请输入姓名' }]}
          >
            <Input
              prefix={<UserOutlined />}
              placeholder="请输入真实姓名"
              autoComplete="name"
            />
          </Form.Item>

          <Form.Item
            label="职位"
            name="position"
            rules={[{ required: true, message: '请输入职位' }]}
          >
            <Input
              prefix={<MailOutlined />}
              placeholder="请输入职位（如：主治医师）"
            />
          </Form.Item>

          <Form.Item
            label="医院"
            name="hospital"
            rules={[{ required: true, message: '请输入医院' }]}
          >
            <Input
              prefix={<MailOutlined />}
              placeholder="请输入所属医院"
            />
          </Form.Item>

          <Form.Item
            label="简介（选填）"
            name="bio"
          >
            <Input.TextArea
              placeholder="请输入个人简介（选填）"
              rows={3}
              maxLength={200}
              showCount
            />
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" block>
              立即注册
            </Button>
          </Form.Item>

          <div style={{ textAlign: 'center' }}>
            已有账号？{' '}
            <Link to="/login" style={{ color: '#667eea' }}>
              立即登录
            </Link>
          </div>
        </Form>
      </Card>
    </div>
  );
};

export default RegisterPage;
