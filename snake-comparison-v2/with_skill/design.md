# 贪吃蛇游戏设计规范

## 1. 设计方向

- **设计风格**: Retro Arcade Lite - 复古街机风格与现代霓虹美学的融合
- **核心理念**: 80年代街机 cabinet 的霓虹视觉语言 + 现代简约设计原则（来源：qiaomu-design-advisor）
- **差异化特色**: 2种主色的克制霓虹效果 + Orbitron 字体 + 微妙CRT扫描线（来源：frontend-design）

## 2. 视觉设计

### 2.1 色彩方案

| 色彩类型 | 色值 | 用途 | 来源 |
|---------|------|------|------|
| 背景主色 | #0a0a0f | 页面背景 | frontend-design |
| 背景辅色 | #12121a | 画布背景 | frontend-design |
| 蛇头色 | #00ff88 | 蛇头高亮 | frontend-design |
| 蛇身色 | #00cc6a | 蛇身 | frontend-design |
| 蛇身暗色 | #009950 | 蛇尾渐变 | frontend-design |
| 食物主色 | #ff6b35 | 食物本体 | frontend-design |
| 食物发光 | #ff8c5a | 食物光晕 | frontend-design |
| UI强调色 | #00d9ff | UI元素、准备状态 | frontend-design |
| 文字主色 | #e0e0e0 | 主要文字 | frontend-design |
| 文字辅色 | #888899 | 次要文字 | frontend-design |
| 网格线 | #1a1a25 | 画布网格 | frontend-design |

### 2.2 字体系统

**字体选择**: 来源 - frontend-design

```css
/* Google Fonts 导入 */
@import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&family=Rajdhani:wght@400;500;600;700&display=swap');

--font-display: 'Orbitron', monospace;  /* 标题、分数显示 */
--font-body: 'Rajdhani', sans-serif;    /* 正文、说明 */
```

**字号层级**:

| 用途 | 字号 | 字重 | 字体 |
|------|------|------|------|
| 游戏标题 | 48px | 900 | Orbitron |
| 分数数字 | 32px | 700 | Orbitron |
| 状态提示 | 24px | 700 | Orbitron |
| 说明文字 | 16px | 500 | Rajdhani |
| 小标签 | 14px | 400 | Rajdhani |

**行高**: 1.5 (来源：qiaomu-design-advisor)

### 2.3 间距系统

**基础单位**: 8px (来源：qiaomu-design-advisor)

| 变量名 | 值 | 用途 |
|--------|-----|------|
| --space-xs | 8px | 最小间距 |
| --space-sm | 16px | 小间距 |
| --space-md | 24px | 中间距 |
| --space-lg | 32px | 大间距 |
| --space-xl | 48px | 超大间距 |

### 2.4 圆角与阴影

**圆角规范** (来源：qiaomu-design-advisor):

| 变量名 | 值 | 用途 |
|--------|-----|------|
| --radius-sm | 4px | 小元素 |
| --radius-md | 8px | 按钮、卡片 |

**发光效果** (来源：frontend-design):

```css
/* 蛇头发光 */
--glow-snake: 0 0 8px #00ff88, 0 0 16px #00ff88, 0 0 32px #00ff88;

/* 食物发光 */
--glow-food: 0 0 6px #ff6b35, 0 0 12px #ff6b35, 0 0 24px #ff6b35;

/* UI 发光 */
--glow-ui: 0 0 8px #00d9ff, 0 0 16px #00d9ff;
```

## 3. 交互设计

### 3.1 动画规范

| 场景 | 时长 | 缓动函数 | 来源 |
|------|------|----------|------|
| 吃食物反馈 | 150ms | ease-out | frontend-design |
| 游戏结束闪烁 | 500ms | ease-in-out | frontend-design |
| 分数更新 | 200ms | ease-out | frontend-design |
| 食物脉冲 | 800ms | ease-in-out infinite | frontend-design |
| UI过渡 | 200-300ms | ease-out | qiaomu-design-advisor |

### 3.2 状态设计

**游戏状态色彩编码** (来源：qiaomu-design-advisor):

| 状态 | 色值 | 说明 |
|------|------|------|
| 准备中 | #00d9ff | 蓝色，等待开始 |
| 进行中 | #00ff88 | 绿色，游戏活跃 |
| 已结束 | #ff3355 | 红色，游戏结束 |

**组件状态**: �态 / 悬停 / 激活 / 禁用

## 4. 布局结构

```
+--------------------------------------------------+
|                  [游戏容器 - 居中]                |
|  +--------------------------------------------+  |
|  |              SNAKE GAME (Orbitron 48px)    |  |
|  +--------------------------------------------+  |
|  |  SCORE: 12        HIGH SCORE: 45           |  |
|  +--------------------------------------------+  |
|  |                                            |  |
|  |         [CANVAS 400x400]                   |  |
|  |         (grid lines #1a1a25)               |  |
|  |                                            |  |
|  +--------------------------------------------+  |
|  |              [状态提示区域]                 |  |
|  +--------------------------------------------+  |
|  |  Press SPACE to start                      |  |
|  |  or Arrow Keys to move                     |  |
|  +--------------------------------------------+  |
+--------------------------------------------------+
```

## 5. 视觉特效

### 5.1 霓虹发光 (来源：frontend-design)

```css
.neon-glow {
  box-shadow: 0 0 10px currentColor,
              0 0 20px currentColor,
              0 0 40px currentColor;
}

.snake-head {
  box-shadow: var(--glow-snake);
}

.food {
  box-shadow: var(--glow-food);
  animation: pulse 0.8s ease-in-out infinite;
}

@keyframes pulse {
  0%, 100% { transform: scale(1); opacity: 1; }
  50% { transform: scale(1.1); opacity: 0.9; }
}
```

### 5.2 CRT 扫描线效果 (来源：frontend-design)

```css
.scanlines::before {
  content: '';
  position: absolute;
  inset: 0;
  background: repeating-linear-gradient(
    0deg,
    rgba(0, 0, 0, 0.1) 0px,
    rgba(0, 0, 0, 0.1) 1px,
    transparent 1px,
    transparent 2px
  );
  pointer-events: none;
  z-index: 10;
}
```

## 6. 设计检查清单 (来源：qiaomu-design-advisor)

- [ ] **间距** — 使用 8px 基础单位，杜绝奇数
- [ ] **色彩** — 2种主色明确（绿/橙），灰度有温度
- [ ] **字体** — Orbitron（标题）+ Rajdhani（正文），行高 1.5
- [ ] **圆角** — 统一规范（4px/8px）
- [ ] **阴影** — 霓虹发光效果，不夸张
- [ ] **动画** — 时长 150-500ms，缓动函数有意义
- [ ] **状态** — 准备/进行/结束状态明确
- [ ] **对比度** — 文字与背景对比度 >= 4.5:1

## 7. 设计来源标注

| 设计方面 | 最佳技能 | 说明 |
|---------|---------|------|
| 整体视觉风格 | frontend-design | Retro Arcade Lite，独特美学 |
| 方案评估与选择 | qiaomu-design-advisor | 三套方案分析，推荐方案B |
| 色彩系统 | frontend-design | 霓虹绿/橙配色 |
| 字体选择 | frontend-design | Orbitron + Rajdhani 独特组合 |
| 间距系统 | qiaomu-design-advisor | 8px 基础单位 |
| 状态设计 | qiaomu-design-advisor | 颜色编码状态系统 |
| 动画规范 | frontend-design | 150-500ms 时长规范 |
| 细节检查清单 | qiaomu-design-advisor | Dieter Rams 十诫 |

## 8. CSS 变量汇总

```css
:root {
  /* 色彩 */
  --bg-primary: #0a0a0f;
  --bg-secondary: #12121a;
  --snake-head: #00ff88;
  --snake-body: #00cc6a;
  --snake-body-dim: #009950;
  --food-primary: #ff6b35;
  --food-glow: #ff8c5a;
  --ui-accent: #00d9ff;
  --ui-accent-dim: #0099cc;
  --text-primary: #e0e0e0;
  --text-secondary: #888899;
  --grid-line: #1a1a25;

  /* 状态色 */
  --status-ready: #00d9ff;
  --status-playing: #00ff88;
  --status-gameover: #ff3355;

  /* 字体 */
  --font-display: 'Orbitron', monospace;
  --font-body: 'Rajdhani', sans-serif;

  /* 间距 */
  --space-xs: 8px;
  --space-sm: 16px;
  --space-md: 24px;
  --space-lg: 32px;
  --space-xl: 48px;

  /* 圆角 */
  --radius-sm: 4px;
  --radius-md: 8px;

  /* 发光效果 */
  --glow-snake: 0 0 8px #00ff88, 0 0 16px #00ff88, 0 0 32px #00ff88;
  --glow-food: 0 0 6px #ff6b35, 0 0 12px #ff6b35, 0 0 24px #ff6b35;
  --glow-ui: 0 0 8px #00d9ff, 0 0 16px #00d9ff;
}
```
