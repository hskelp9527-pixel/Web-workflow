# 登录注册功能 开发计划

## 1. 项目初始化

### 1.1 技术栈选择
- **前端框架**: React 18 + TypeScript
- **构建工具**: Vite
- **UI组件库**: Ant Design 5.x
- **路由**: React Router v6
- **状态管理**: React Hooks (useState, useEffect)
- **存储**: localStorage (Mock数据)

### 1.2 项目结构
```
pet-consultation/
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── src/
    ├── main.tsx           # 应用入口
    ├── App.tsx            # 根组件
    ├── router.tsx         # 路由配置
    ├── pages/             # 页面组件
    │   ├── LoginPage.tsx      # 登录页面
    │   ├── RegisterPage.tsx   # 注册页面
    │   └── DoctorWorkbench.tsx # 医生工作台
    ├── components/        # 通用组件
    │   └── PasswordModal.tsx  # 错误提示弹窗
    ├── services/          # 业务逻辑
    │   └── authService.ts     # 认证服务
    ├── types/             # 类型定义
    │   └── user.ts             # 用户类型
    └── utils/             # 工具函数
        └── storage.ts          # 存储工具
```

## 2. 开发任务拆解

### Phase 1: 项目初始化 (1小时)
- [ ] 创建 Vite + React + TypeScript 项目
- [ ] 安装依赖 (antd, react-router-dom)
- [ ] 配置基础路由
- [ ] 创建目录结构

### Phase 2: 类型定义与工具函数 (30分钟)
- [ ] 定义 User 类型接口
- [ ] 实现 storage 工具函数 (localStorage 封装)
- [ ] 实现密码验证工具

### Phase 3: 认证服务开发 (1小时)
- [ ] 实现 mock 用户存储
- [ ] 实现登录逻辑
- [ ] 实现注册逻辑
- [ ] 实现"记住我"功能

### Phase 4: 登录页面开发 (1.5小时)
- [ ] 创建登录页面 UI
- [ ] 实现表单输入绑定
- [ ] 实现登录按钮逻辑
- [ ] 实现错误弹窗提示
- [ ] 实现记住我功能
- [ ] 添加注册页面链接

### Phase 5: 注册页面开发 (1.5小时)
- [ ] 创建注册页面 UI
- [ ] 实现表单输入绑定
- [ ] 实现表单验证
  - 用户名：字母数字8位以上
  - 密码：不少于6位
  - 姓名、职位、医院：必填
- [ ] 实现注册按钮逻辑
- [ ] 添加立即登录链接

### Phase 6: 医生工作台页面 (30分钟)
- [ ] 创建简单的工作台页面
- [ ] 显示登录用户信息
- [ ] 添加退出登录功能

### Phase 7: 测试与完善 (1小时)
- [ ] 端到端功能测试
- [ ] 表单验证测试
- [ ] 边界情况处理
- [ ] UI 优化

## 3. 详细实现说明

### 3.1 存储方案
使用 localStorage 模拟数据库：

```typescript
// 存储键
const STORAGE_KEYS = {
  USERS: 'pet_consultation_users',
  REMEMBER_ME: 'pet_consultation_remember',
  CURRENT_USER: 'pet_consultation_current_user'
};

// 默认测试数据
const DEFAULT_USERS = [
  {
    id: '1',
    username: 'doctor1234',
    password: '123456',
    name: '张医生',
    position: '主治医师',
    hospital: '爱心宠物医院',
    bio: '从事宠物医疗10年',
    createdAt: '2026-03-11'
  }
];
```

### 3.2 表单验证规则

**登录页面**:
- 用户名：非空
- 密码：非空

**注册页面**:
- 用户名：正则 `/^[a-zA-Z0-9]{8,}$/`，且唯一
- 密码：长度 >= 6
- 姓名：非空
- 职位：非空
- 医院：非空

### 3.3 路由配置

```typescript
const routes = [
  { path: '/', redirect: '/login' },
  { path: '/login', component: LoginPage },
  { path: '/register', component: RegisterPage },
  { path: '/doctor/workbench', component: DoctorWorkbench }
];
```

### 3.4 错误处理

- 登录失败：使用 Ant Design Modal 显示错误
- 注册失败：使用 Ant Design Message 显示具体错误信息
- 表单验证：实时显示错误状态

## 4. 预期成果

1. 功能完整的登录注册系统
2. 代码结构清晰，易于扩展
3. UI 美观，用户体验良好
4. 包含基本的测试数据

## 5. 时间估算

总计约 7 小时开发时间
- 项目初始化: 1 小时
- 核心功能开发: 4 小时
- UI 实现: 1.5 小时
- 测试完善: 0.5 小时
