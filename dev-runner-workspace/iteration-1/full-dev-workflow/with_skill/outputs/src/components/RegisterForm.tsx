import React, { useState } from 'react';
import { Form, Input, Button, message } from 'antd';
import { UserOutlined, LockOutlined, IdcardOutlined, MedicineBoxOutlined, BankOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { authService } from '../services/authService';

interface RegisterFormValues {
  username: string;
  password: string;
  confirmPassword: string;
  name: string;
  position: string;
  hospital: string;
  bio?: string;
}

/**
 * 注册表单组件
 */
export const RegisterForm: React.FC = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm<RegisterFormValues>();

  const onFinish = async (values: RegisterFormValues) => {
    setLoading(true);
    try {
      const result = authService.register({
        username: values.username,
        password: values.password,
        name: values.name,
        position: values.position,
        hospital: values.hospital,
        bio: values.bio,
      });

      if (result.success) {
        message.success(result.message || '注册成功');
        // 跳转登录页
        navigate('/login');
      } else {
        message.error(result.message || '注册失败');
      }
    } catch (error) {
      message.error('注册失败，请稍后重试');
    } finally {
      setLoading(false);
    }
  };

  const validateUsername = (_: unknown, value: string) => {
    if (!value) {
      return Promise.reject(new Error('请输入用户名'));
    }
    if (value.length < 8) {
      return Promise.reject(new Error('用户名至少8位'));
    }
    if (!/^[a-zA-Z0-9]+$/.test(value)) {
      return Promise.reject(new Error('用户名只能包含字母和数字'));
    }
    return Promise.resolve();
  };

  const validatePassword = (_: unknown, value: string) => {
    if (!value) {
      return Promise.reject(new Error('请输入密码'));
    }
    if (value.length < 6) {
      return Promise.reject(new Error('密码至少6位'));
    }
    return Promise.resolve();
  };

  const validateConfirmPassword = (_: unknown, value: string) => {
    if (!value) {
      return Promise.reject(new Error('请确认密码'));
    }
    if (value !== form.getFieldValue('password')) {
      return Promise.reject(new Error('两次输入的密码不一致'));
    }
    return Promise.resolve();
  };

  return (
    <Form
      form={form}
      name="register"
      onFinish={onFinish}
      autoComplete="off"
      size="large"
      layout="vertical"
    >
      <Form.Item
        label="用户名"
        name="username"
        rules={[{ validator: validateUsername }]}
      >
        <Input
          prefix={<UserOutlined />}
          placeholder="用户名（字母数字，至少8位）"
        />
      </Form.Item>

      <Form.Item
        label="密码"
        name="password"
        rules={[{ validator: validatePassword }]}
      >
        <Input.Password
          prefix={<LockOutlined />}
          placeholder="密码（至少6位）"
        />
      </Form.Item>

      <Form.Item
        label="确认密码"
        name="confirmPassword"
        dependencies={['password']}
        rules={[{ validator: validateConfirmPassword }]}
      >
        <Input.Password
          prefix={<LockOutlined />}
          placeholder="再次输入密码"
        />
      </Form.Item>

      <Form.Item
        label="姓名"
        name="name"
        rules={[{ required: true, message: '请输入姓名' }]}
      >
        <Input
          prefix={<IdcardOutlined />}
          placeholder="请输入姓名"
        />
      </Form.Item>

      <Form.Item
        label="职位"
        name="position"
        rules={[{ required: true, message: '请输入职位' }]}
      >
        <Input
          prefix={<IdcardOutlined />}
          placeholder="请输入职位"
        />
      </Form.Item>

      <Form.Item
        label="医院"
        name="hospital"
        rules={[{ required: true, message: '请输入医院' }]}
      >
        <Input
          prefix={<BankOutlined />}
          placeholder="请输入医院"
        />
      </Form.Item>

      <Form.Item
        label="简介"
        name="bio"
      >
        <Input.TextArea
          placeholder="请输入简介（选填）"
          rows={3}
        />
      </Form.Item>

      <Form.Item>
        <Button type="primary" htmlType="submit" block loading={loading}>
          立即注册
        </Button>
      </Form.Item>

      <Form.Item style={{ marginBottom: 0, textAlign: 'center' }}>
        <span style={{ color: '#999' }}>已有账号？</span>
        <Button type="link" onClick={() => navigate('/login')}>
          立即登录
        </Button>
      </Form.Item>
    </Form>
  );
};
