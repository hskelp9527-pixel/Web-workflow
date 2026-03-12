# 萌宠领养平台 MVP技术方案

## 文档信息
- **版本**: v1.0
- **创建日期**: 2026-03-11
- **状态**: 草稿

## 1. MVP概述

### 1.1 MVP目标
快速验证宠物领养平台的核心价值，验证用户需求和领养流程的可行性。

### 1.2 MVP范围界定

**包含的功能**:
- 用户注册登录
- 宠物列表浏览
- 宠物详情查看
- 领养申请提交
- 管理员审核功能
- 申请状态通知

**不包含的功能**（留待后续版本）:
- 智能推荐算法
- 社区互动功能
- 在线支付/押金
- 宠物健康档案管理
- 地图定位搜索

### 1.3 成功标准
- 完成至少10对宠物领养匹配
- 用户满意度 > 4.0/5
- 系统稳定运行，无重大bug

## 2. 技术架构

### 2.1 整体架构

采用前后端分离架构，前端使用React构建用户界面，后端使用Node.js提供RESTful API服务，数据库使用MySQL存储核心数据。

### 2.2 技术选型

#### 前端
- **框架**: React 18
- **状态管理**: Zustand
- **UI组件库**: Ant Design
- **构建工具**: Vite
- **路由**: React Router v6
- **HTTP客户端**: Axios
- **选型理由**: React生态成熟，Ant Design提供丰富的企业级组件，Vite构建速度快

#### 后端
- **运行时**: Node.js 18+
- **框架**: Express.js
- **API规范**: RESTful
- **ORM**: Prisma
- **身份认证**: JWT
- **参数验证**: Joi
- **选型理由**: Node.js与前端技术栈统一，Express轻量灵活，Prisma提供类型安全的数据库操作

#### 数据库
- **主数据库**: MySQL 8.0
- **缓存**: Redis (待确认: 是否需要)
- **选型理由**: MySQL成熟稳定，满足关系数据存储需求

#### 基础设施
- **部署**: Docker + Docker Compose
- **CI/CD**: (待确认: GitHub Actions / GitLab CI)
- **监控**: (待确认: 是否需要)
- **对象存储**: (待确认: 阿里云OSS / 腾讯云COS)

### 2.3 系统架构图

```mermaid
graph TB
    A[用户] --> B[React前端]
    B --> C[Express API]
    C --> D[MySQL数据库]
    C --> E[Redis缓存]
    C --> F[对象存储]

    G[管理员] --> B
    C --> H[邮件/短信服务]
```

## 3. 功能模块设计

### 3.1 模块划分

| 模块 | 功能 | 优先级 |
|------|------|--------|
| 用户模块 | 注册、登录、个人信息 | P0 |
| 宠物模块 | 浏览、搜索、详情 | P0 |
| 申请模块 | 提交申请、查看状态 | P0 |
| 审核模块 | 审核申请、处理审批 | P0 |
| 通知模块 | 状态变更通知 | P1 |

### 3.2 核心模块详细设计

#### 模块1：用户模块
**职责**: 处理用户注册、登录、个人信息管理

**API设计**:
- `POST /api/auth/register` - 用户注册
- `POST /api/auth/login` - 用户登录
- `GET /api/users/profile` - 获取个人信息
- `PUT /api/users/profile` - 更新个人信息

**数据模型**:
```typescript
interface User {
  id: string;
  username: string;
  email: string;
  phone?: string;
  role: 'user' | 'admin' | 'shelter';
  isVerified: boolean;
  createdAt: Date;
  updatedAt: Date;
}
```

#### 模块2：宠物模块
**职责**: 宠物信息管理、浏览、搜索

**API设计**:
- `GET /api/pets` - 获取宠物列表（支持分页、筛选）
- `GET /api/pets/:id` - 获取宠物详情
- `POST /api/pets` - 发布宠物信息（送养人/管理员）
- `PUT /api/pets/:id` - 更新宠物信息
- `DELETE /api/pets/:id` - 下架宠物

**数据模型**:
```typescript
interface Pet {
  id: string;
  name: string;
  type: 'cat' | 'dog' | 'other';
  breed?: string;
  age?: number;
  gender: 'male' | 'female';
  description: string;
  images: string[];
  location: string;
  status: 'available' | 'pending' | 'adopted';
  shelterId: string; // 送养人ID
  createdAt: Date;
  updatedAt: Date;
}
```

#### 模块3：申请模块
**职责**: 领养申请的创建和状态管理

**API设计**:
- `POST /api/applications` - 提交领养申请
- `GET /api/applications` - 获取申请列表
- `GET /api/applications/:id` - 获取申请详情
- `GET /api/users/applications` - 获取我的申请

**数据模型**:
```typescript
interface Application {
  id: string;
  userId: string;
  petId: string;
  status: 'pending' | 'approved' | 'rejected' | 'completed';
  applicationForm: {
    name: string;
    phone: string;
    address: string;
    housingType: 'apartment' | 'house' | 'other';
    hasExperience: boolean;
    reason: string;
  };
  reviewedBy?: string;
  reviewedAt?: Date;
  reviewNote?: string;
  createdAt: Date;
  updatedAt: Date;
}
```

#### 模块4：审核模块
**职责**: 管理员审核领养申请

**API设计**:
- `GET /api/admin/applications` - 获取待审核申请列表
- `PUT /api/admin/applications/:id/review` - 审核申请（通过/拒绝）

## 4. 数据库设计

### 4.1 ER图
```
User (用户) 1:N Application (申请) N:1 Pet (宠物) N:1 User (送养人)
User (管理员) 1:N Application (审核)
```

### 4.2 表结构设计

#### 表1：users（用户表）
| 字段名 | 类型 | 说明 | 约束 |
|--------|------|------|------|
| id | CHAR(36) | 主键UUID | PRIMARY KEY |
| username | VARCHAR(50) | 用户名 | NOT NULL, UNIQUE |
| email | VARCHAR(100) | 邮箱 | NOT NULL, UNIQUE |
| password_hash | VARCHAR(255) | 密码哈希 | NOT NULL |
| phone | VARCHAR(20) | 手机号 | |
| role | ENUM | 角色(user/admin/shelter) | DEFAULT 'user' |
| is_verified | BOOLEAN | 实名认证 | DEFAULT FALSE |
| created_at | TIMESTAMP | 创建时间 | DEFAULT NOW() |
| updated_at | TIMESTAMP | 更新时间 | ON UPDATE NOW() |

#### 表2：pets（宠物表）
| 字段名 | 类型 | 说明 | 约束 |
|--------|------|------|------|
| id | CHAR(36) | 主键UUID | PRIMARY KEY |
| name | VARCHAR(50) | 宠物名称 | NOT NULL |
| type | ENUM | 类型(cat/dog/other) | NOT NULL |
| breed | VARCHAR(50) | 品种 | |
| age | INT | 年龄(月) | |
| gender | ENUM | 性别(male/female) | NOT NULL |
| description | TEXT | 描述 | |
| images | JSON | 图片URL数组 | |
| location | VARCHAR(100) | 所在地 | |
| status | ENUM | 状态(available/pending/adopted) | DEFAULT 'available' |
| shelter_id | CHAR(36) | 送养人ID | FOREIGN KEY → users(id) |
| created_at | TIMESTAMP | 创建时间 | DEFAULT NOW() |
| updated_at | TIMESTAMP | 更新时间 | ON UPDATE NOW() |

#### 表3：applications（申请表）
| 字段名 | 类型 | 说明 | 约束 |
|--------|------|------|------|
| id | CHAR(36) | 主键UUID | PRIMARY KEY |
| user_id | CHAR(36) | 申请人ID | FOREIGN KEY → users(id) |
| pet_id | CHAR(36) | 宠物ID | FOREIGN KEY → pets(id) |
| status | ENUM | 状态 | DEFAULT 'pending' |
| application_form | JSON | 申请表单内容 | |
| reviewed_by | CHAR(36) | 审核人ID | FOREIGN KEY → users(id) |
| reviewed_at | TIMESTAMP | 审核时间 | |
| review_note | TEXT | 审核意见 | |
| created_at | TIMESTAMP | 创建时间 | DEFAULT NOW() |
| updated_at | TIMESTAMP | 更新时间 | ON UPDATE NOW() |

## 5. 开发计划

### 5.1 里程碑

| 阶段 | 目标 | 预估工期 | 依赖 |
|------|------|----------|------|
| 需求确认 | 完成PRD评审 | 2天 | - |
| 技术准备 | 搭建项目框架 | 3天 | 需求确认 |
| 核心开发 | 完成P0功能开发 | 15天 | 技术准备 |
| 联调测试 | 完成功能测试 | 5天 | 核心开发 |
| 上线部署 | 生产环境发布 | 2天 | 测试验收 |

**总计**: 约27天（约4周）

### 5.2 详细任务拆解

#### Sprint 1: 基础搭建与用户模块 (5天)
- [ ] 前后端项目初始化 - 1天
- [ ] 数据库设计与创建 - 1天
- [ ] 用户注册登录API - 1天
- [ ] 前端登录注册页面 - 1天
- [ ] JWT认证中间件 - 0.5天
- [ ] 单元测试编写 - 0.5天

#### Sprint 2: 宠物模块 (6天)
- [ ] 宠物数据模型和API - 2天
- [ ] 宠物列表页面（筛选、分页） - 2天
- [ ] 宠物详情页面 - 1天
- [ ] 图片上传功能 - 1天

#### Sprint 3: 申请与审核模块 (7天)
- [ ] 领养申请API - 2天
- [ ] 申请表单页面 - 2天
- [ ] 管理员审核页面 - 2天
- [ ] 状态通知功能 - 1天

#### Sprint 4: 完善与测试 (5天)
- [ ] 个人中心页面 - 1天
- [ ] 错误处理和边界情况 - 1天
- [ ] 集成测试 - 2天
- [ ] Bug修复 - 1天

#### Sprint 5: 部署上线 (4天)
- [ ] Docker镜像构建 - 1天
- [ ] 生产环境配置 - 1天
- [ ] 数据库迁移 - 0.5天
- [ ] 监控配置 - 0.5天
- [ ] 灰度发布 - 1天

## 6. 测试策略

### 6.1 测试类型
- **单元测试**: 覆盖核心业务逻辑，目标覆盖率 > 70%
- **集成测试**: 测试API接口和数据流转
- **E2E测试**: 测试关键用户流程（浏览-申请-审核）

### 6.2 测试工具
- 前端: Vitest + React Testing Library
- 后端: Jest + Supertest
- E2E: (待确认: Playwright / Cypress)

## 7. 部署方案

### 7.1 部署架构
- 前端: Nginx静态托管
- 后端: Node.js服务 (PM2进程管理)
- 数据库: MySQL 8.0 单机部署

### 7.2 部署流程
1. 代码推送到main分支
2. CI/CD自动构建Docker镜像
3. 镜像推送到容器仓库
4. 更新生产环境容器
5. 执行数据库迁移
6. 健康检查验证

### 7.3 回滚策略
- 保留上一版本Docker镜像
- 数据库迁移支持回滚脚本
- 出现问题立即回滚到上一版本

## 8. 风险评估与应对

| 风险 | 概率 | 影响 | 应对措施 |
|------|------|------|----------|
| 图片存储成本超预期 | 中 | 中 | 使用CDN+压缩优化 |
| 审核人力不足 | 高 | 高 | 限制每日申请量，逐步放开 |
| 用户注册量低 | 中 | 高 | 与救助站合作获取初始宠物数据 |

## 9. 成本估算

### 9.1 开发成本
- 前端开发: 1人 × 20天 = 20人天
- 后端开发: 1人 × 20天 = 20人天
- 测试: 0.5人 × 15天 = 7.5人天
- **总计**: 约47.5人天

### 9.2 运营成本（月）
- 服务器: (待确认: 阿里云/腾讯云) 约500-1000元
- 数据库: 约300-500元
- 对象存储: 约200-500元
- **总计**: 约1000-2000元/月

## 10. 后续规划

### 10.1 v1.1 规划
- 智能推荐算法
- 用户评价系统
- 领养后回访功能
- 宠物健康档案

### 10.2 长期愿景
打造国内最值得信赖的宠物领养平台，建立完整的宠物生态服务体系，包括领养、医疗、用品、社区等全方位服务。

## 附录

### A. 技术参考文档
- React官方文档: https://react.dev
- Express.js指南: https://expressjs.com
- Prisma文档: https://www.prisma.io/docs

### B. 代码规范
- 使用ESLint + Prettier统一代码风格
- 遵循Airbnb JavaScript风格指南
- Git提交信息遵循Conventional Commits规范
