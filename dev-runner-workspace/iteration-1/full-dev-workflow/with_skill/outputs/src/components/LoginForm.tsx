import React, { useState, useEffect } from 'react';
import { Form, Input, Button, Checkbox, message } from 'antd';
import { UserOutlined, LockOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { authService } from '../services/authService';

interface LoginFormValues {
  username: string;
  password: string;
  rememberMe?: boolean;
}

/**
 * 登录表单组件
 */
export const LoginForm: React.FC = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm<LoginFormValues>();

  // 初始化记住的用户名
  useEffect(() => {
    const rememberedUsername = authService.getRememberedUsername();
    if (rememberedUsername) {
      form.setFieldsValue({ username: rememberedUsername, rememberMe: true });
    }
  }, [form]);

  const onFinish = async (values: LoginFormValues) => {
    setLoading(true);
    try {
      const result = authService.login({
        username: values.username,
        password: values.password,
        rememberMe: values.rememberMe,
      });

      if (result.success) {
        message.success(result.message || '登录成功');
        // 保存当前用户
        if (result.user) {
          authService.saveCurrentUser(result.user);
        }
        // 跳转医生端工作台
        navigate('/workbench');
      } else {
        message.error(result.message || '登录失败');
      }
    } catch (error) {
      message.error('登录失败，请稍后重试');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Form
      form={form}
      name="login"
      initialValues={{ rememberMe: false }}
      onFinish={onFinish}
      autoComplete="off"
      size="large"
    >
      <Form.Item
        name="username"
        rules={[{ required: true, message: '请输入用户名' }]}
      >
        <Input
          prefix={<UserOutlined />}
          placeholder="用户名"
        />
      </Form.Item>

      <Form.Item
        name="password"
        rules={[{ required: true, message: '请输入密码' }]}
      >
        <Input.Password
          prefix={<LockOutlined />}
          placeholder="密码"
        />
      </Form.Item>

      <Form.Item>
        <Form.Item name="rememberMe" valuePropName="checked" noStyle>
          <Checkbox>记住我</Checkbox>
        </Form.Item>
      </Form.Item>

      <Form.Item>
        <Button type="primary" htmlType="submit" block loading={loading}>
          登录
        </Button>
      </Form.Item>

      <Form.Item style={{ marginBottom: 0, textAlign: 'center' }}>
        <span style={{ color: '#999' }}>还没有账号？</span>
        <Button type="link" onClick={() => navigate('/register')}>
          注册账号
        </Button>
      </Form.Item>
    </Form>
  );
};
