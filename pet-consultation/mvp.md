# 萌宠在线问诊平台 MVP技术方案

## 文档信息
- **版本**: v1.0
- **创建日期**: 2026-03-11
- **状态**: 草稿

## 1. MVP概述

### 1.1 MVP目标
验证宠物在线问诊的核心价值，验证用户对远程问诊的接受度，验证医生入驻和服务的可行性。

### 1.2 MVP范围界定

**包含的功能**:
- 用户/医生注册登录
- 医生列表展示
- 图文问诊（文字+图片+语音消息）
- 语音通话
- 视频通话
- 订单支付与状态管理
- 医生评价

**不包含的功能**（留待后续版本）:
- 宠物健康档案
- 电子处方
- 智能分诊
- 疫苗/体检提醒
- 复杂的运营后台

### 1.3 成功标准
- 完成至少100单问诊
- 医生响应时间 < 10分钟
- 用户满意度 > 4.0/5
- 至少20名医生入驻

## 2. 技术架构

### 2.1 整体架构

采用WebRTC实现实时音视频通话，前后端分离架构，使用WebSocket处理实时消息，第三方音视频SDK降低实现复杂度。

### 2.2 技术选型

#### 前端
- **框架**: React 18
- **状态管理**: Zustand
- **UI组件库**: Ant Design
- **构建工具**: Vite
- **路由**: React Router v6
- **实时通信**: Socket.IO Client
- **音视频**: 声网Agora / 腾云TRTC (待确认)
- **即时通讯**: 环信IM / 融云IM (待确认)
- **选型理由**: React生态成熟，第三方IM/音视频SDK可降低开发难度

#### 后端
- **运行时**: Node.js 18+
- **框架**: NestJS
- **API规范**: RESTful + WebSocket
- **ORM**: TypeORM
- **身份认证**: JWT
- **实时通信**: Socket.IO
- **音视频**: 与前端同一SDK
- **任务队列**: Bull (处理异步任务)
- **选型理由**: NestJS结构清晰，TypeORM类型安全，Socket.IO处理实时消息

#### 数据库
- **主数据库**: PostgreSQL 14
- **缓存**: Redis 7
- **消息队列**: Redis (Bull使用)
- **选型理由**: PostgreSQL功能强大，支持JSON字段；Redis高性能缓存

#### 基础设施
- **部署**: Docker + Docker Compose
- **反向代理**: Nginx
- **CI/CD**: GitHub Actions
- **监控**: (待确认: Sentry / 阿里云ARMS)
- **日志**: Winston + ELK (待确认)

### 2.3 系统架构图

```mermaid
graph TB
    A[用户端] --> B[React前端]
    C[医生端] --> B
    B --> D[Nginx]
    D --> E[NestJS API]
    E --> F[(PostgreSQL)]
    E --> G[(Redis)]
    E --> H[Socket.IO服务]

    B --> I[音视频SDK]
    C --> I
    I --> J[声网/腾云服务]

    E --> K[支付网关]
    E --> L[短信服务]
```

## 3. 功能模块设计

### 3.1 模块划分

| 模块 | 功能 | 优先级 |
|------|------|--------|
| 用户模块 | 注册登录、个人信息 | P0 |
| 医生模块 | 医生列表、详情、入驻 | P0 |
| 问诊模块 | 图文/语音/视频问诊 | P0 |
| 订单模块 | 订单创建、支付、状态 | P0 |
| 评价模块 | 医生评分、评论 | P0 |
| 消息模块 | 实时消息推送 | P0 |
| 通话模块 | 音视频通话管理 | P0 |

### 3.2 核心模块详细设计

#### 模块1：用户模块
**职责**: 用户和医生的注册、登录、认证

**API设计**:
- `POST /api/auth/register` - 用户注册
- `POST /api/auth/login` - 用户登录
- `POST /api/auth/doctor/register` - 医生入驻申请
- `GET /api/users/profile` - 获取个人信息
- `PUT /api/users/profile` - 更新个人信息

**数据模型**:
```typescript
interface User {
  id: string;
  phone: string;
  nickname: string;
  avatar: string;
  role: 'user' | 'doctor' | 'admin';
  createdAt: Date;
}

interface Doctor extends User {
  realName: string;
  licenseNo: string; // 执业证号
  licensePhoto: string; // 证件照片
  specialty: string[]; // 擅长领域
  experience: number; // 从业年限
  hospital?: string; // 所属医院
  consultationPrice: {
    text: number; // 图文问诊价格
    voice: number; // 语音问诊价格
    video: number; // 视频问诊价格
  };
  isOnline: boolean;
  rating: number;
  reviewCount: number;
}
```

#### 模块2：问诊模块
**职责**: 处理图文、语音、视频三种问诊模式

**API设计**:
- `POST /api/consultations` - 创建问诊订单
- `GET /api/consultations/:id` - 获取问诊详情
- `GET /api/consultations/active` - 获取进行中的问诊
- `PUT /api/consultations/:id/accept` - 医生接单
- `PUT /api/consultations/:id/complete` - 完成问诊
- `POST /api/consultations/:id/messages` - 发送消息（图文）

**WebSocket事件**:
- `consultation:start` - 开始问诊
- `consultation:message` - 实时消息
- `consultation:end` - 结束问诊

**数据模型**:
```typescript
interface Consultation {
  id: string;
  userId: string;
  doctorId: string;
  petInfo: {
    name: string;
    type: 'cat' | 'dog' | 'other';
    age?: number;
    gender?: 'male' | 'female';
  };
  type: 'text' | 'voice' | 'video';
  status: 'pending' | 'accepted' | 'ongoing' | 'completed' | 'cancelled';
  symptoms: string; // 症状描述
  images: string[]; // 症状图片
  price: number;
  acceptedAt?: Date;
  completedAt?: Date;
  createdAt: Date;
}

interface Message {
  id: string;
  consultationId: string;
  senderId: string;
  type: 'text' | 'image' | 'audio';
  content: string;
  createdAt: Date;
}
```

#### 模块3：通话模块
**职责**: 管理语音和视频通话

**API设计**:
- `POST /api/call/token` - 获取通话Token
- `POST /api/call/start` - 发起通话
- `POST /api/call/answer` - 接听通话
- `POST /api/call/end` - 结束通话
- `POST /api/call/reject` - 拒绝通话

**数据模型**:
```typescript
interface Call {
  id: string;
  consultationId: string;
  callerId: string;
  receiverId: string;
  type: 'voice' | 'video';
  status: 'calling' | 'connected' | 'ended' | 'rejected';
  startTime?: Date;
  endTime?: Date;
  duration?: number; // 通话时长(秒)
  channel: string; // 音视频频道ID
}
```

#### 模块4：订单模块
**职责**: 订单创建、支付、状态管理

**API设计**:
- `POST /api/orders` - 创建订单
- `GET /api/orders/:id` - 获取订单详情
- `GET /api/orders` - 订单列表
- `POST /api/orders/:id/pay` - 支付订单
- `POST /api/orders/:id/refund` - 申请退款

**数据模型**:
```typescript
interface Order {
  id: string;
  userId: string;
  consultationId: string;
  amount: number;
  status: 'unpaid' | 'paid' | 'refunded' | 'cancelled';
  paymentMethod?: 'wechat' | 'alipay';
  transactionId?: string;
  paidAt?: Date;
  createdAt: Date;
}
```

## 4. 数据库设计

### 4.1 ER图
```
User (用户) 1:N Consultation (问诊) N:1 Doctor (医生)
User (用户) 1:N Order (订单) 1:1 Consultation
Consultation (问诊) 1:N Message (消息)
User (用户) 1:N Review (评价) N:1 Doctor (医生)
```

### 4.2 表结构设计

#### 表1：users（用户表）
| 字段名 | 类型 | 说明 | 约束 |
|--------|------|------|------|
| id | UUID | 主键 | PRIMARY KEY |
| phone | VARCHAR(20) | 手机号 | NOT NULL, UNIQUE |
| password_hash | VARCHAR(255) | 密码哈希 | NOT NULL |
| nickname | VARCHAR(50) | 昵称 | |
| avatar | VARCHAR(255) | 头像URL | |
| role | VARCHAR(20) | 角色 | NOT NULL |
| created_at | TIMESTAMP | 创建时间 | DEFAULT NOW() |
| updated_at | TIMESTAMP | 更新时间 | ON UPDATE NOW() |

#### 表2：doctors（医生表）
| 字段名 | 类型 | 说明 | 约束 |
|--------|------|------|------|
| id | UUID | 主键 | PRIMARY KEY, FOREIGN KEY→users(id) |
| real_name | VARCHAR(50) | 真实姓名 | NOT NULL |
| license_no | VARCHAR(50) | 执业证号 | NOT NULL, UNIQUE |
| license_photo | VARCHAR(255) | 证件照片 | NOT NULL |
| specialty | TEXT[] | 擅长领域 | |
| experience | INT | 从业年限 | |
| hospital | VARCHAR(100) | 所属医院 | |
| is_verified | BOOLEAN | 资质审核 | DEFAULT FALSE |
| text_price | DECIMAL(10,2) | 图文价格 | DEFAULT 19.9 |
| voice_price | DECIMAL(10,2) | 语音价格 | DEFAULT 29.9 |
| video_price | DECIMAL(10,2) | 视频价格 | DEFAULT 49.9 |
| rating | DECIMAL(3,2) | 评分 | DEFAULT 0 |
| review_count | INT | 评价数 | DEFAULT 0 |

#### 表3：consultations（问诊表）
| 字段名 | 类型 | 说明 | 约束 |
|--------|------|------|------|
| id | UUID | 主键 | PRIMARY KEY |
| user_id | UUID | 用户ID | FOREIGN KEY→users(id) |
| doctor_id | UUID | 医生ID | FOREIGN KEY→doctors(id) |
| pet_name | VARCHAR(50) | 宠物名字 | |
| pet_type | VARCHAR(20) | 宠物类型 | |
| pet_age | INT | 宠物年龄(月) | |
| pet_gender | VARCHAR(10) | 宠物性别 | |
| type | VARCHAR(20) | 问诊类型 | NOT NULL |
| status | VARCHAR(20) | 订单状态 | DEFAULT 'pending' |
| symptoms | TEXT | 症状描述 | |
| images | TEXT[] | 症状图片 | |
| price | DECIMAL(10,2) | 问诊费用 | |
| accepted_at | TIMESTAMP | 接单时间 | |
| completed_at | TIMESTAMP | 完成时间 | |
| created_at | TIMESTAMP | 创建时间 | DEFAULT NOW() |

#### 表4：messages（消息表）
| 字段名 | 类型 | 说明 | 约束 |
|--------|------|------|------|
| id | UUID | 主键 | PRIMARY KEY |
| consultation_id | UUID | 问诊ID | FOREIGN KEY→consultations(id) |
| sender_id | UUID | 发送者ID | FOREIGN KEY→users(id) |
| type | VARCHAR(20) | 消息类型 | NOT NULL |
| content | TEXT | 消息内容 | |
| created_at | TIMESTAMP | 创建时间 | DEFAULT NOW() |

#### 表5：calls（通话记录表）
| 字段名 | 类型 | 说明 | 约束 |
|--------|------|------|------|
| id | UUID | 主键 | PRIMARY KEY |
| consultation_id | UUID | 问诊ID | FOREIGN KEY→consultations(id) |
| caller_id | UUID | 发起者ID | FOREIGN KEY→users(id) |
| receiver_id | UUID | 接听者ID | FOREIGN KEY→users(id) |
| call_type | VARCHAR(20) | 通话类型 | NOT NULL |
| status | VARCHAR(20) | 通话状态 | DEFAULT 'calling' |
| channel | VARCHAR(100) | 音视频频道 | |
| start_time | TIMESTAMP | 开始时间 | |
| end_time | TIMESTAMP | 结束时间 | |
| duration | INT | 通话时长(秒) | |

#### 表6：orders（订单表）
| 字段名 | 类型 | 说明 | 约束 |
|--------|------|------|------|
| id | UUID | 主键 | PRIMARY KEY |
| user_id | UUID | 用户ID | FOREIGN KEY→users(id) |
| consultation_id | UUID | 问诊ID | FOREIGN KEY→consultations(id) |
| amount | DECIMAL(10,2) | 金额 | NOT NULL |
| status | VARCHAR(20) | 订单状态 | DEFAULT 'unpaid' |
| payment_method | VARCHAR(20) | 支付方式 | |
| transaction_id | VARCHAR(100) | 第三方交易号 | |
| paid_at | TIMESTAMP | 支付时间 | |
| created_at | TIMESTAMP | 创建时间 | DEFAULT NOW() |

## 5. 开发计划

### 5.1 里程碑

| 阶段 | 目标 | 预估工期 | 依赖 |
|------|------|----------|------|
| 需求确认 | 完成PRD评审 | 3天 | - |
| 技术准备 | 搭建项目框架 | 5天 | 需求确认 |
| 核心开发 | 完成P0功能开发 | 25天 | 技术准备 |
| 集成测试 | 完成联调测试 | 7天 | 核心开发 |
| 试运行 | 小规模试运行 | 5天 | 集成测试 |

**总计**: 约45天（约6-7周）

### 5.2 详细任务拆解

#### Sprint 1: 基础框架与用户系统 (8天)
- [ ] 前后端项目初始化 - 1天
- [ ] 数据库设计与创建 - 1天
- [ ] 用户注册登录API - 1.5天
- [ ] JWT认证中间件 - 0.5天
- [ ] 前端登录注册页面 - 1.5天
- [ ] 医生入驻申请功能 - 1天
- [ ] WebSocket服务搭建 - 1天
- [ ] 单元测试 - 0.5天

#### Sprint 2: 问诊核心功能 (10天)
- [ ] 医生列表与详情页 - 2天
- [ ] 图文问诊功能（IM集成） - 3天
- [ ] 问诊订单创建与支付 - 2天
- [ ] 订单状态管理 - 1天
- [ ] 消息推送 - 1天
- [ ] 测试 - 1天

#### Sprint 3: 音视频通话 (10天)
- [ ] 音视频SDK集成选型 - 1天
- [ ] 语音通话功能 - 3天
- [ ] 视频通话功能 - 3天
- [ ] 通话管理界面 - 2天
- [ ] 通话记录与统计 - 1天

#### Sprint 4: 完善功能 (7天)
- [ ] 医生评价系统 - 2天
- [ ] 用户个人中心 - 1.5天
- [ ] 医生工作台 - 2天
- [ ] 订单列表与详情 - 1天
- [ ] 通知功能 - 0.5天

#### Sprint 5: 测试与优化 (7天)
- [ ] 集成测试 - 2天
- [ ] 音视频质量优化 - 2天
- [ ] 性能优化 - 1天
- [ ] Bug修复 - 1天
- [ ] 试运行准备 - 1天

#### Sprint 6: 部署与试运行 (3天)
- [ ] 生产环境部署 - 1天
- [ ] 监控告警配置 - 0.5天
- [ ] 试运行 - 1天
- [ ] 问题修复 - 0.5天

## 6. 测试策略

### 6.1 测试类型
- **单元测试**: 覆盖核心业务逻辑，目标覆盖率 > 70%
- **集成测试**: 测试API接口和数据流转
- **E2E测试**: 测试关键用户流程
- **压力测试**: 模拟并发通话场景
- **音视频测试**: 不同网络环境下的通话质量

### 6.2 测试工具
- 前端: Vitest + React Testing Library
- 后端: Jest
- E2E: Playwright
- 压力测试: k6 / Artillery
- 音视频: 人工测试为主

## 7. 部署方案

### 7.1 部署架构
- 前端: Nginx静态托管 + CDN
- 后端: Node.js集群 (PM2)
- 数据库: PostgreSQL主从复制
- Redis: 哨兵模式
- 音视频: 使用第三方服务(声网/腾云)

### 7.2 部署流程
1. 代码推送到main分支
2. CI/CD自动运行测试
3. 构建Docker镜像
4. 拉取新镜像，重启服务
5. 数据库迁移
6. 健康检查验证

### 7.3 回滚策略
- 保留上一版本Docker镜像
- 数据库迁移支持回滚
- 出现问题5分钟内回滚

## 8. 风险评估与应对

| 风险 | 概率 | 影响 | 应对措施 |
|------|------|------|----------|
| 音视频技术难度高 | 高 | 高 | 使用成熟SDK，预留充足开发时间 |
| 医生资源不足 | 中 | 高 | 提前招募种子医生 |
| 用户付费意愿低 | 中 | 高 | 提供免费体验券 |
| 并发通话卡顿 | 中 | 中 | 压力测试，准备扩容方案 |
| 医疗纠纷风险 | 低 | 高 | 免责声明，购买保险(待确认) |

## 9. 成本估算

### 9.1 开发成本
- 前端开发: 1人 × 35天 = 35人天
- 后端开发: 1人 × 35天 = 35人天
- 测试: 0.5人 × 20天 = 10人天
- **总计**: 约80人天

### 9.2 运营成本（月）
| 项目 | 费用 | 说明 |
|------|------|------|
| 服务器 | 2000-4000元 | 2-4台云服务器 |
| 数据库 | 1000-2000元 | PostgreSQL + Redis |
| CDN | 500-1000元 | 静态资源加速 |
| 音视频 | 3000-8000元 | 按使用量计费(待确认) |
| 短信/推送 | 500-1000元 | 消息通知 |
| **总计** | **7000-16000元/月** | |

### 9.3 第三方服务成本
- 音视频服务: (待确认: 声网/腾云报价)
- 即时通讯: (待确认: 环信/融云报价)
- 支付通道: 0.6%手续费

## 10. 待确认事项

### 10.1 业务决策
- [ ] 三种问诊模式的具体定价
- [ ] 医生分成比例
- [ ] 订单超时时间设置
- [ ] 退款规则细节
- [ ] 是否需要购买医疗责任保险

### 10.2 技术决策
- [ ] 音视频SDK选型（声网 vs 腾云）
- [ ] 即时通讯方案（自研 vs 第三方）
- [ ] 支付方式（微信 vs 支付宝 vs 都支持）
- [ ] 监控方案选择

## 附录

### A. 技术参考文档
- React官方文档: https://react.dev
- NestJS文档: https://docs.nestjs.com
- 声网Agora文档: https://docs.agora.io

### B. 代码规范
- ESLint + Prettier
- Git提交规范: Conventional Commits
- TypeScript严格模式
