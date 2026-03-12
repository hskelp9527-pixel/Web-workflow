import React from 'react';
import { Button, Card, Descriptions } from 'antd';
import { LogoutOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { authService } from '../services/authService';
import { User } from '../types/user';

/**
 * 医生端工作台组件
 */
export const Workbench: React.FC = () => {
  const navigate = useNavigate();
  const user = authService.getCurrentUser() as User | null;

  const handleLogout = () => {
    authService.logout();
    navigate('/login');
  };

  return (
    <div className="workbench">
      <div className="workbench-header">
        <h1>医生端工作台</h1>
        <Button type="primary" danger icon={<LogoutOutlined />} onClick={handleLogout}>
          退出登录
        </Button>
      </div>

      <Card title="欢迎回来" className="workbench-welcome">
        {user ? (
          <Descriptions column={2} bordered>
            <Descriptions.Item label="用户名">{user.username}</Descriptions.Item>
            <Descriptions.Item label="姓名">{user.name}</Descriptions.Item>
            <Descriptions.Item label="职位">{user.position}</Descriptions.Item>
            <Descriptions.Item label="医院">{user.hospital}</Descriptions.Item>
            {user.bio && (
              <Descriptions.Item label="简介" span={2}>
                {user.bio}
              </Descriptions.Item>
            )}
          </Descriptions>
        ) : (
          <p>未找到用户信息</p>
        )}
      </Card>

      <div className="workbench-content">
        <Card title="工作台功能">
          <p>工作台功能开发中...</p>
        </Card>
      </div>
    </div>
  );
};
