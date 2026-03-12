# 医生端登录注册功能 开发任务清单

## 当前状态
- **当前任务**: TASK-1 - 初始化项目结构
- **已完成任务**: 0/8
- **当前阶段**: 待领取

## 任务列表

### 📋 待领取任务

- [ ] **TASK-1** - 初始化项目结构
  - **状态**: 待领取
  - **类型**: 基础搭建
  - **TDD步骤**:
    1. 编写测试用例
    2. 运行测试（预期失败）
    3. 编写最小可工作代码
    4. 运行测试（预期通过）
    5. 重构优化
    6. 验收确认

- [ ] **TASK-2** - 实现Mock存储服务
  - **状态**: 待领取
  - **类型**: 服务层
  - **依赖任务**: TASK-1

- [ ] **TASK-3** - 实现认证服务
  - **状态**: 待领取
  - **类型**: 服务层
  - **依赖任务**: TASK-2

- [ ] **TASK-4** - 开发登录页
  - **状态**: 待领取
  - **类型**: 页面
  - **依赖任务**: TASK-3

- [ ] **TASK-5** - 开发注册页
  - **状态**: 待领取
  - **类型**: 页面
  - **依赖任务**: TASK-3

- [ ] **TASK-6** - 开发医生端工作台占位页
  - **状态**: 待领取
  - **类型**: 页面
  - **依赖任务**: TASK-1

- [ ] **TASK-7** - 配置路由系统
  - **状态**: 待领取
  - **类型**: 配置
  - **依赖任务**: TASK-1

- [ ] **TASK-8** - 集成测试与优化
  - **状态**: 待领取
  - **类型**: 测试
  - **依赖任务**: TASK-4, TASK-5, TASK-6, TASK-7

## 任务详细说明

### TASK-1: 初始化项目结构

#### 功能描述
创建React + TypeScript + Vite项目，配置基础开发环境，创建项目目录结构。

#### 验收标准
- [ ] 项目使用Vite + React + TypeScript初始化
- [ ] 创建完整的目录结构（src/components, src/services, src/utils, src/types, src/pages）
- [ ] 配置Ant Design UI库
- [ ] 配置React Router
- [ ] 配置Vitest测试环境

#### 测试用例（TDD第一步）
```typescript
describe('Project Structure', () => {
  it('should have all required directories', () => {
    // 验证目录存在
  });

  it('should have correct package.json dependencies', () => {
    // 验证依赖配置
  });
});
```

#### 文件清单
- 新建文件：package.json
- 新建文件：tsconfig.json
- 新建文件：vite.config.ts
- 新建文件：vitest.config.ts
- 新建文件：src/main.tsx
- 新建文件：src/App.tsx
- 新建文件：index.html

#### 依赖任务
- 无

#### 预估时间
1小时

---

### TASK-2: 实现Mock存储服务

#### 功能描述
实现基于LocalStorage的Mock存储服务，用于保存和读取用户数据。

#### 验收标准
- [ ] 能够保存用户数据到LocalStorage
- [ ] 能够从LocalStorage读取用户数据
- [ ] 能够检查用户名是否已存在
- [ ] 能够验证用户名和密码

#### 测试用例（TDD第一步）
```typescript
describe('MockStorageService', () => {
  describe('saveUser', () => {
    it('should save user to localStorage', () => {
      // 测试保存用户
    });
  });

  describe('getUser', () => {
    it('should get user by username', () => {
      // 测试获取用户
    });

    it('should return null if user not found', () => {
      // 测试用户不存在
    });
  });

  describe('validateUser', () => {
    it('should return user when credentials are correct', () => {
      // 测试正确凭证
    });

    it('should return null when credentials are wrong', () => {
      // 测试错误凭证
    });
  });
});
```

#### 文件清单
- 新建文件：src/services/mockStorage.ts
- 新建文件：src/types/user.ts

#### 依赖任务
- TASK-1

#### 预估时间
1小时

---

### TASK-3: 实现认证服务

#### 功能描述
实现认证服务，包含注册、登录、记住我等功能的业务逻辑。

#### 验收标准
- [ ] 注册功能：验证用户名格式（字母数字最少8位）
- [ ] 注册功能：验证密码长度（不少于6位）
- [ ] 注册功能：验证必填字段
- [ ] 注册功能：保存用户信息
- [ ] 登录功能：验证用户名密码
- [ ] 登录功能：记住我功能
- [ ] 登录功能：返回登录结果

#### 测试用例（TDD第一步）
```typescript
describe('AuthService', () => {
  describe('register', () => {
    it('should register user with valid data', () => {
      // 测试正常注册
    });

    it('should throw error when username is invalid', () => {
      // 测试用户名验证
    });

    it('should throw error when password is too short', () => {
      // 测试密码验证
    });

    it('should throw error when required fields are missing', () => {
      // 测试必填字段验证
    });
  });

  describe('login', () => {
    it('should login with correct credentials', () => {
      // 测试正确登录
    });

    it('should throw error with wrong credentials', () => {
      // 测试错误登录
    });

    it('should save remember me to localStorage', () => {
      // 测试记住我功能
    });
  });
});
```

#### 文件清单
- 新建文件：src/services/authService.ts

#### 依赖任务
- TASK-2

#### 预估时间
1小时

---

### TASK-4: 开发登录页

#### 功能描述
创建登录页面组件，包含用户名密码输入、登录按钮、记住我复选框、注册账号链接。

#### 验收标准
- [ ] 显示用户名输入框
- [ ] 显示密码输入框
- [ ] 显示登录按钮
- [ ] 显示记住我复选框
- [ ] 显示注册账号链接
- [ ] 点击登录按钮调用登录服务
- [ ] 登录成功跳转医生端工作台
- [ ] 登录失败弹窗提醒
- [ ] 记住我保存到浏览器
- [ ] 点击注册账号跳转注册页

#### 测试用例（TDD第一步）
```typescript
describe('LoginPage', () => {
  it('should render username input', () => {
    // 测试用户名输入框
  });

  it('should render password input', () => {
    // 测试密码输入框
  });

  it('should render login button', () => {
    // 测试登录按钮
  });

  it('should render remember me checkbox', () => {
    // 测试记住我复选框
  });

  it('should render register link', () => {
    // 测试注册链接
  });

  it('should call authService.login on submit', () => {
    // 测试登录调用
  });

  it('should navigate to workbench on success', () => {
    // 测试登录成功跳转
  });

  it('should show error message on failure', () => {
    // 测试登录失败弹窗
  });

  it('should save remember me to localStorage', () => {
    // 测试记住我保存
  });
});
```

#### 文件清单
- 新建文件：src/pages/Login.tsx
- 新建文件：src/components/LoginForm.tsx

#### 依赖任务
- TASK-3

#### 预估时间
2小时

---

### TASK-5: 开发注册页

#### 功能描述
创建注册页面组件，包含用户名、密码、姓名、职位、医院、简介输入，立即注册按钮，立即登录链接。

#### 验收标准
- [ ] 显示用户名输入框
- [ ] 显示密码输入框
- [ ] 显示姓名输入框
- [ ] 显示职位输入框
- [ ] 显示医院输入框
- [ ] 显示简介输入框
- [ ] 显示立即注册按钮
- [ ] 显示立即登录链接
- [ ] 用户名验证：字母数字，最少8位
- [ ] 密码验证：不少于6位
- [ ] 姓名、职位、医院必填验证
- [ ] 简介选填
- [ ] 注册成功跳转登录页
- [ ] 点击立即登录跳转登录页

#### 测试用例（TDD第一步）
```typescript
describe('RegisterPage', () => {
  it('should render all input fields', () => {
    // 测试所有输入框
  });

  it('should validate username format', () => {
    // 测试用户名验证
  });

  it('should validate password length', () => {
    // 测试密码验证
  });

  it('should validate required fields', () => {
    // 测试必填字段
  });

  it('should call authService.register on submit', () => {
    // 测试注册调用
  });

  it('should navigate to login on success', () => {
    // 测试注册成功跳转
  });

  it('should navigate to login when clicking login link', () => {
    // 测试立即登录跳转
  });
});
```

#### 文件清单
- 新建文件：src/pages/Register.tsx
- 新建文件：src/components/RegisterForm.tsx

#### 依赖任务
- TASK-3

#### 预估时间
2小时

---

### TASK-6: 开发医生端工作台占位页

#### 功能描述
创建简单的医生端工作台占位页面，用于登录成功后的跳转目标。

#### 验收标准
- [ ] 显示工作台标题
- [ ] 显示欢迎信息
- [ ] 显示当前登录用户信息

#### 测试用例（TDD第一步）
```typescript
describe('WorkbenchPage', () => {
  it('should render workbench title', () => {
    // 测试标题显示
  });

  it('should render welcome message', () => {
    // 测试欢迎信息
  });

  it('should render user info', () => {
    // 测试用户信息
  });
});
```

#### 文件清单
- 新建文件：src/pages/Workbench.tsx
- 新建文件：src/components/Workbench.tsx

#### 依赖任务
- TASK-1

#### 预估时间
0.5小时

---

### TASK-7: 配置路由系统

#### 功能描述
配置React Router，设置登录页、注册页、医生端工作台的路由。

#### 验收标准
- [ ] 配置BrowserRouter
- [ ] 配置登录路由 /login
- [ ] 配置注册路由 /register
- [ ] 配置工作台路由 /workbench
- [ ] 默认路由跳转到登录页

#### 测试用例（TDD第一步）
```typescript
describe('Router', () => {
  it('should render login page at /login', () => {
    // 测试登录路由
  });

  it('should render register page at /register', () => {
    // 测试注册路由
  });

  it('should render workbench at /workbench', () => {
    // 测试工作台路由
  });

  it('should redirect to login by default', () => {
    // 测试默认路由
  });
});
```

#### 文件清单
- 修改文件：src/App.tsx

#### 依赖任务
- TASK-1

#### 预估时间
0.5小时

---

### TASK-8: 集成测试与优化

#### 功能描述
编写集成测试，测试完整的登录注册流程，并进行代码优化。

#### 验收标准
- [ ] 测试完整的登录流程
- [ ] 测试完整的注册流程
- [ ] 测试页面跳转
- [ ] 测试记住我功能
- [ ] 代码优化
- [ ] 测试覆盖率 > 80%

#### 测试用例（TDD第一步）
```typescript
describe('Integration Tests', () => {
  describe('Login Flow', () => {
    it('should complete login flow successfully', () => {
      // 测试完整登录流程
    });
  });

  describe('Register Flow', () => {
    it('should complete register flow successfully', () => {
      // 测试完整注册流程
    });
  });
});
```

#### 文件清单
- 新建文件：tests/integration/authFlow.test.tsx

#### 依赖任务
- TASK-4, TASK-5, TASK-6, TASK-7

#### 预估时间
1小时

---

## 任务领取说明
回复"领取任务"开始当前任务的开发
回复"跳过"进入下一个任务
回复"查看计划"查看完整开发计划
