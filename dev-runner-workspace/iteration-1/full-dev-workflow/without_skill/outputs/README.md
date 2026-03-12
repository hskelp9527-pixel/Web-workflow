# 萌宠在线问诊平台 - 登录注册功能

## 项目概述

这是萌宠在线问诊平台的登录注册功能模块，使用 React + TypeScript + Vite + Ant Design 开发。

## 功能特性

### 登录页面 (`/login`)
- 用户名密码登录
- 记住我功能（保存用户名到 localStorage）
- 密码错误弹窗提示
- 登录成功跳转到医生工作台
- 注册账号链接

### 注册页面 (`/register`)
- 用户名验证：字母数字组合，最少8位
- 密码验证：不少于6位
- 姓名、职位、医院必填
- 简介选填
- 注册成功跳转到登录页
- 立即登录链接

### 医生工作台 (`/doctor/workbench`)
- 显示当前登录用户信息
- 退出登录功能
- 未登录自动跳转到登录页

## 技术栈

- **框架**: React 18
- **语言**: TypeScript
- **构建工具**: Vite
- **UI组件库**: Ant Design 5.x
- **路由**: React Router v6
- **存储**: localStorage (Mock数据)

## 安装与运行

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 预览生产版本
npm run preview
```

## 测试账号

默认测试账号：
- 用户名: `doctor1234`
- 密码: `123456`

## 数据存储

本项目使用 localStorage 进行 Mock 数据存储：

| 存储键 | 说明 |
|--------|------|
| `pet_consultation_users` | 用户列表 |
| `pet_consultation_remember` | 记住我信息 |
| `pet_consultation_current_user` | 当前登录用户 |

## 项目结构

```
src/
├── main.tsx              # 应用入口
├── App.tsx               # 根组件
├── router.tsx            # 路由配置
├── pages/                # 页面组件
│   ├── LoginPage.tsx     # 登录页面
│   ├── RegisterPage.tsx  # 注册页面
│   └── DoctorWorkbench.tsx  # 医生工作台
├── services/             # 业务逻辑
│   └── authService.ts    # 认证服务
├── types/                # 类型定义
│   └── user.ts           # 用户类型
└── utils/                # 工具函数
    └── storage.ts        # 存储工具
```

## 验收标准

- [x] 登录页面可正常访问
- [x] 输入正确用户名密码可成功登录并跳转
- [x] 输入错误密码显示错误弹窗
- [x] 记住我功能正常工作
- [x] 注册账号链接可跳转到注册页
- [x] 注册页面表单验证正确
- [x] 注册成功后跳转到登录页
- [x] 立即登录链接可跳转到登录页
