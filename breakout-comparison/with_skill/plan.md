# 打砖块游戏 开发计划

## 1. 项目概述

- **项目名称**：Breakout Game（打砖块游戏）
- **项目目标**：开发一个单HTML页面的弹球打砖块游戏
- **技术栈**：HTML5 Canvas + 原生 JavaScript + CSS3

## 2. 设计规范引用

- **详细设计**：`C:\work\test_02\breakout-comparison\with_skill\design.md`
- **设计风格**：复古街机 + 现代霓虹美学
- **色彩方案**：深色背景 + 霓虹色彩（蓝/红/橙/黄/绿）
- **字体**：Press Start 2P / Segoe UI

## 3. 功能模块分解

### 3.1 游戏画布与渲染系统

- **功能描述**：创建Canvas画布，实现游戏元素绘制
- **验收标准**：
  - 画布尺寸 800x600
  - 深色渐变背景
  - 霓虹蓝边框
- **设计要点**：
  - 使用 `design.md` 中的色彩变量
  - 圆角规范 4px
  - 发光效果 `--glow-md`

### 3.2 小球系统

- **功能描述**：实现小球运动、速度矢量、反弹
- **验收标准**：
  - 小球有速度矢量（vx, vy）
  - 撞击墙壁反弹（vx 或 vy 取反）
  - 小球发光效果
  - 直径 10px
- **设计要点**：
  - 颜色：`--ball-color: #ffffff`
  - 发光：`--ball-glow`

### 3.3 挡板系统

- **功能描述**：挡板跟随鼠标移动，反弹小球
- **验收标准**：
  - 挡板跟随鼠标水平移动
  - 小球撞击挡板反弹
  - 根据击中位置改变反弹角度
- **设计要点**：
  - 尺寸：100px x 12px
  - 颜色：`--paddle-color: #00f5ff`
  - 发光效果

### 3.4 砖块系统

- **功能描述**：生成砖块网格，实现碰撞检测
- **验收标准**：
  - 砖块按行排列，颜色渐变
  - 小球碰撞后砖块消失
  - 碰撞检测（AABB）
- **设计要点**：
  - 尺寸：75px x 25px
  - 5种颜色渐变
  - 圆角 4px

### 3.5 计分与生命系统

- **功能描述**：显示分数、生命值，游戏结束判断
- **验收标准**：
  - 显示当前分数
  - 显示剩余生命（初始3条）
  - 球落底扣生命
  - 生命为0游戏结束
- **设计要点**：
  - 字体：`--font-ui`
  - 颜色：`--text-primary`

### 3.6 游戏状态管理

- **功能描述**：管理游戏状态（准备、进行、暂停、结束）
- **验收标准**：
  - 开始界面：标题 + 开始按钮
  - 游戏中：实时更新
  - 游戏结束：显示最终分数 + 重玩按钮
- **设计要点**：
  - 状态转换流畅
  - UI 清晰易懂

### 3.7 视觉特效（可选增强）

- **功能描述**：砖块消除粒子效果
- **验收标准**：
  - 砖块消除时产生粒子
  - 粒子自然消散
- **设计要点**：
  - 动画时长 300-500ms
  - 粒子数量限制

## 4. 开发顺序

1. **阶段一：基础框架**（30分钟）
   - HTML结构
   - CSS样式系统
   - Canvas初始化

2. **阶段二：核心游戏逻辑**（60分钟）
   - 小球运动与边界反弹
   - 挡板控制与碰撞
   - 砖块生成与碰撞检测

3. **阶段三：游戏系统**（30分钟）
   - 计分与生命系统
   - 游戏状态管理
   - UI界面

4. **阶段四：优化与特效**（30分钟）
   - 视觉效果优化
   - 性能优化
   - 用户体验打磨

## 5. 技术栈

- **前端框架**：原生 JavaScript（ES6+）
- **渲染**：HTML5 Canvas API
- **样式**：CSS3 + CSS变量
- **动画**：requestAnimationFrame
- **数据存储**：无（纯前端游戏）

## 6. 项目结构

```
breakout-game.html  # 单文件实现
├── HTML 结构
├── <style> CSS 样式
└── <script> JavaScript 逻辑
    ├── Game 类（游戏主控）
    ├── Ball 类（小球）
    ├── Paddle 类（挡板）
    ├── Brick 类（砖块）
    ├── Particle 类（粒子效果）
    └── 工具函数
```

## 7. TDD要求

由于是游戏项目，TDD主要体现在：
- 每个功能模块开发前先定义验收标准
- 代码以实现功能为目标
- 手动测试验证游戏逻辑
- 关键算法（碰撞检测）需要验证正确性

## 8. 物理系统说明

### 8.1 速度矢量
```javascript
ball.x += ball.vx;
ball.y += ball.vy;
```

### 8.2 墙壁反弹
```javascript
// 左右墙
if (ball.x <= 0 || ball.x >= canvas.width) {
    ball.vx = -ball.vx;
}
// 顶墙
if (ball.y <= 0) {
    ball.vy = -ball.vy;
}
```

### 8.3 挡板反弹（带角度偏移）
```javascript
let hitPoint = ball.x - (paddle.x + paddle.width / 2);
let normalizedHit = hitPoint / (paddle.width / 2);
ball.vx = normalizedHit * maxSpeed;
ball.vy = -Math.abs(ball.vy);
```

### 8.4 AABB 碰撞检测
```javascript
function checkCollision(ball, brick) {
    return ball.x < brick.x + brick.width &&
           ball.x + ball.size > brick.x &&
           ball.y < brick.y + brick.height &&
           ball.y + ball.size > brick.y;
}
```
