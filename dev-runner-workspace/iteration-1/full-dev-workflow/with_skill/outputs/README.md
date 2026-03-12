# 医生端登录注册功能

基于React + TypeScript + Ant Design + Vite开发的医生端登录注册系统。

## 功能特性

### 登录页
- 用户名密码登录
- 记住我功能（保存到浏览器）
- 密码错误弹窗提醒
- 登录成功跳转医生端工作台
- 注册账号入口

### 注册页
- 用户名验证：字母数字，最少8位
- 密码验证：不少于6位
- 姓名、职位、医院必填
- 简介选填
- 注册成功跳转登录页
- 立即登录入口

### 医生端工作台
- 显示当前登录用户信息
- 退出登录功能

## 技术栈

- **前端框架**: React 18
- **类型系统**: TypeScript
- **构建工具**: Vite
- **UI组件库**: Ant Design 5
- **路由**: React Router 6
- **测试框架**: Vitest + Testing Library
- **数据存储**: Mock (LocalStorage)

## 项目结构

```
src/
├── components/           # 组件
│   ├── LoginForm.tsx     # 登录表单
│   ├── RegisterForm.tsx  # 注册表单
│   └── Workbench.tsx     # 工作台
├── services/             # 服务层
│   ├── authService.ts    # 认证服务
│   └── mockStorage.ts    # Mock存储
├── types/                # 类型定义
│   └── user.ts           # 用户类型
├── pages/                # 页面
│   ├── Login.tsx         # 登录页
│   ├── Register.tsx      # 注册页
│   └── Workbench.tsx     # 工作台页
├── App.tsx               # 应用根组件
└── main.tsx              # 入口文件

tests/
├── unit/                 # 单元测试
│   ├── authService.test.ts
│   └── mockStorage.test.ts
└── integration/          # 集成测试
    └── authFlow.test.tsx
```

## 安装和运行

### 安装依赖
```bash
npm install
```

### 开发模式
```bash
npm run dev
```

### 构建生产版本
```bash
npm run build
```

### 运行测试
```bash
npm run test
```

## API文档

### AuthService

#### register(data: RegisterRequest): AuthResponse
注册新用户

- username: 用户名（字母数字，至少8位）
- password: 密码（至少6位）
- name: 姓名（必填）
- position: 职位（必填）
- hospital: 医院（必填）
- bio: 简介（选填）

#### login(data: LoginRequest): AuthResponse
用户登录

- username: 用户名
- password: 密码
- rememberMe: 是否记住我

## 测试覆盖

- AuthService: 100% 覆盖率
- MockStorageService: 100% 覆盖率
- 完整的登录注册流程集成测试

## 开发流程

本项目采用TDD（测试驱动开发）模式开发：

1. 先编写测试用例
2. 运行测试（失败）
3. 编写最小可工作代码
4. 运行测试（通过）
5. 重构优化

## 问题反馈

如发现问题，请在 `debug.md` 文件中记录。
