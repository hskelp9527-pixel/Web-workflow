import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Form, Input, Checkbox, Button, Card, Modal, Space } from 'antd';
import { UserOutlined, LockOutlined } from '@ant-design/icons';
import type { LoginForm } from '../types/user';
import { login, getRememberedUsername } from '../services/authService';
import { storage } from '../utils/storage';

const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const [form] = Form.useForm<LoginForm>();
  const [errorModalOpen, setErrorModalOpen] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // 页面加载时，检查记住的用户名
  useEffect(() => {
    const rememberedUsername = getRememberedUsername();
    if (rememberedUsername) {
      form.setFieldsValue({ username: rememberedUsername, rememberMe: true });
    }
  }, [form]);

  const handleSubmit = (values: LoginForm) => {
    const result = login(values);

    if (result.success) {
      // 登录成功，跳转到医生工作台
      navigate('/doctor/workbench');
    } else {
      // 登录失败，显示错误弹窗
      setErrorMessage(result.message || '登录失败');
      setErrorModalOpen(true);
    }
  };

  const handleModalOk = () => {
    setErrorModalOpen(false);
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
          maxWidth: 400,
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
          borderRadius: '12px'
        }}
        title={
          <div style={{ textAlign: 'center', fontSize: '20px', fontWeight: 'bold' }}>
            萌宠在线问诊平台
          </div>
        }
      >
        <Form
          form={form}
          name="login"
          initialValues={{ rememberMe: false }}
          onFinish={handleSubmit}
          size="large"
        >
          <Form.Item
            name="username"
            rules={[{ required: true, message: '请输入用户名' }]}
          >
            <Input
              prefix={<UserOutlined />}
              placeholder="请输入用户名"
              autoComplete="username"
            />
          </Form.Item>

          <Form.Item
            name="password"
            rules={[{ required: true, message: '请输入密码' }]}
          >
            <Input.Password
              prefix={<LockOutlined />}
              placeholder="请输入密码"
              autoComplete="current-password"
            />
          </Form.Item>

          <Form.Item>
            <Form.Item name="rememberMe" valuePropName="checked" noStyle>
              <Checkbox>记住我</Checkbox>
            </Form.Item>
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" block>
              登录
            </Button>
          </Form.Item>

          <div style={{ textAlign: 'center' }}>
            还没有账号？{' '}
            <Link to="/register" style={{ color: '#667eea' }}>
              注册账号
            </Link>
          </div>
        </Form>
      </Card>

      <Modal
        title="登录失败"
        open={errorModalOpen}
        onOk={handleModalOk}
        cancelButtonProps={{ style: { display: 'none' } }}
        okText="确定"
      >
        <p>{errorMessage}</p>
      </Modal>
    </div>
  );
};

export default LoginPage;
