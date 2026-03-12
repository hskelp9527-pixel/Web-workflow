import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { LoginPage } from './pages/Login';
import { RegisterPage } from './pages/Register';
import { WorkbenchPage } from './pages/Workbench';
import './App.css';

/**
 * 应用根组件
 */
function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* 默认路由跳转到登录页 */}
        <Route path="/" element={<Navigate to="/login" replace />} />

        {/* 登录页 */}
        <Route path="/login" element={<LoginPage />} />

        {/* 注册页 */}
        <Route path="/register" element={<RegisterPage />} />

        {/* 医生端工作台 */}
        <Route path="/workbench" element={<WorkbenchPage />} />

        {/* 404页面 */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
