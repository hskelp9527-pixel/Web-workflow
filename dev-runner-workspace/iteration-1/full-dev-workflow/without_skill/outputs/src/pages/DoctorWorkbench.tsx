import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, Button, Descriptions, Avatar, Space, Typography } from 'antd';
import { UserOutlined, LogoutOutlined } from '@ant-design/icons';
import { getCurrentUser, logout } from '../services/authService';

const { Title, Text } = Typography;

interface CurrentUser {
  id: string;
  username: string;
  name: string;
  position: string;
  hospital: string;
  bio?: string;
}

const DoctorWorkbench: React.FC = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<CurrentUser | null>(null);

  useEffect(() => {
    const currentUser = getCurrentUser();
    if (!currentUser) {
      // 未登录，跳转到登录页
      navigate('/login');
      return;
    }
    setUser(currentUser);
  }, [navigate]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!user) {
    return null;
  }

  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#f0f2f5',
        padding: '24px'
      }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        {/* 头部 */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '24px'
          }}
        >
          <Title level={2} style={{ margin: 0 }}>
            医生工作台
          </Title>
          <Button
            type="primary"
            danger
            icon={<LogoutOutlined />}
            onClick={handleLogout}
          >
            退出登录
          </Button>
        </div>

        {/* 用户信息卡片 */}
        <Card
          style={{
            marginBottom: '24px',
            borderRadius: '8px',
            boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)'
          }}
        >
          <Space size="large" align="start">
            <Avatar size={80} icon={<UserOutlined />} />
            <div style={{ flex: 1 }}>
              <Title level={3} style={{ marginBottom: '8px' }}>
                {user.name}
              </Title>
              <Text type="secondary">@{user.username}</Text>
            </div>
          </Space>
        </Card>

        {/* 详细信息 */}
        <Card
          title="个人信息"
          style={{
            borderRadius: '8px',
            boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)'
          }}
        >
          <Descriptions column={2} bordered>
            <Descriptions.Item label="用户名">{user.username}</Descriptions.Item>
            <Descriptions.Item label="姓名">{user.name}</Descriptions.Item>
            <Descriptions.Item label="职位">{user.position}</Descriptions.Item>
            <Descriptions.Item label="所属医院">{user.hospital}</Descriptions.Item>
            {user.bio && (
              <Descriptions.Item label="个人简介" span={2}>
                {user.bio}
              </Descriptions.Item>
            )}
          </Descriptions>
        </Card>

        {/* 功能区占位 */}
        <div style={{ marginTop: '24px' }}>
          <Card
            title="快速操作"
            style={{
              borderRadius: '8px',
              boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)'
            }}
          >
            <Space direction="vertical" style={{ width: '100%' }}>
              <Text type="secondary">待开发功能：</Text>
              <ul style={{ marginTop: '8px' }}>
                <li>查看问诊订单</li>
                <li>管理预约时间</li>
                <li>查看患者列表</li>
                <li>查看收入统计</li>
              </ul>
            </Space>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default DoctorWorkbench;
