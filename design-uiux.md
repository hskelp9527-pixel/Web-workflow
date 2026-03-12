# 个人门户网站 设计方案（UI/UX Pro Max版）

## 设计方向
**数据库驱动 × 风格参考 × 设计系统**

基于设计模式数据库，采用 **"瑞士国际主义 + 微霓虹"** 风格组合。

---

## 1. 风格参考

| 风格维度 | 选择 | 来源 |
|----------|------|------|
| **视觉风格** | 瑞士国际主义 | Designspike |
| **配色方案** | 微霓虹 Dark Mode | Refactoring UI |
| **字体搭配** | Space Grotesk + IBM Plex Sans | Fonts in Use |
| **动画风格** | 苹果式平滑 | Human Interface Guidelines |
| **布局模式** | 非对称网格 | 99designs 发现 |

---

## 2. 色彩数据库

### 配色方案选择：微霓虹暗色模式

```css
:root {
  /* ===== 主色板 - 赛博朋克微调 ===== */
  /* 参考：Refactoring UI + Vercel 暗色模式 */

  /* 背景层次 */
  --bg-0: #000000;        /* 纯黑 - 最深 */
  --bg-1: #0a0a0a;        /* 几乎黑 */
  --bg-2: #111111;        /* 深灰 */
  --bg-3: #1a1a1a;        /* 卡片背景 */
  --bg-4: #222222;        /* 悬停状态 */

  /* 文字层次 */
  --text-0: #ffffff;      /* 纯白 - 主要 */
  --text-1: #e5e5e5;      /* 亮灰 */
  --text-2: #a3a3a3;      /* 中灰 - 次要 */
  --text-3: #737373;      /* 暗灰 - 禁用 */

  /* ===== 霓虹点缀色 ===== */
  /* 参考：Linear App + Stripe */
  --neon-purple: #a855f7;
  --neon-pink: #ec4899;
  --neon-blue: #3b82f6;
  --neon-cyan: #06b6d4;
  --neon-green: #22c55e;

  /* 主色选择：紫-粉渐变 */
  --primary: #a855f7;
  --primary-glow: rgba(168, 85, 247, 0.4);

  /* 辅助色 */
  --secondary: #ec4899;
  --secondary-glow: rgba(236, 72, 153, 0.4);

  /* ===== 功能色 ===== */
  --success: #22c55e;
  --warning: #f59e0b;
  --error: #ef4444;
  --info: #3b82f6;

  /* ===== 边框 ===== */
  --border-1: rgba(255, 255, 255, 0.08);
  --border-2: rgba(255, 255, 255, 0.12);
  --border-neon: rgba(168, 85, 247, 0.5);
}
```

### 色彩搭配原理

| 配对 | 效果 | 应用场景 |
|------|------|----------|
| 黑 + 霓虹紫 | 高对比，未来感 | 标题、CTA |
| 深灰 + 亮白 | 舒适阅读 | 正文 |
| 渐变紫→粉 | 视觉焦点 | 特殊元素 |
| 发光边框 | 科技感 | 卡片悬停 |

---

## 3. 字体数据库

### 字体搭配：几何 + 人体工学

```css
/* 字体对来源：Fonts in Use - 科技类网站常用搭配 */
@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=IBM+Plex+Sans:wght@300;400;500;600&display=swap');

:root {
  /* 标题字体 - Space Grotesk */
  /* 特点：几何感、科技感、独特 */
  --font-display: 'Space Grotesk', sans-serif;

  /* 正文字体 - IBM Plex Sans */
  /* 特点：人体工学、高可读性 */
  --font-body: 'IBM Plex Sans', sans-serif;

  /* 代码字体 */
  --font-mono: 'SF Mono', 'Fira Code', monospace;

  /* 字号系统 - 型录比例 */
  --scale-ratio: 1.25; /* major third */

  --text-xs: 0.75rem;      /* 12px */
  --text-sm: 0.875rem;     /* 14px */
  --text-base: 1rem;       /* 16px */
  --text-md: 1.25rem;      /* 20px */
  --text-lg: 1.563rem;     /* 25px */
  --text-xl: 1.953rem;     /* 31px */
  --text-2xl: 2.441rem;    /* 39px */
  --text-3xl: 3.052rem;    /* 49px */
  --text-4xl: 3.815rem;    /* 61px */
}
```

### 字体使用规范

| 场景 | 字体 | 字重 | 字号 | 行高 |
|------|------|------|------|------|
| 主标题 | Space Grotesk | 700 | 3xl-4xl | 1.1 |
| 副标题 | Space Grotesk | 600 | xl-2xl | 1.2 |
| 正文 | IBM Plex Sans | 400 | base | 1.6 |
| 小字 | IBM Plex Sans | 400 | sm-xs | 1.5 |
| 按钮 | Space Grotesk | 600 | base | 1 |

---

## 4. 间距数据库

### 8点基准网格系统

```css
:root {
  /* Fibonacci 序列调整间距 */
  --space-0: 0;
  --space-1: 0.25rem;   /* 4px */
  --space-2: 0.5rem;    /* 8px - 基准 */
  --space-3: 0.75rem;   /* 12px */
  --space-4: 1rem;      /* 16px */
  --space-5: 1.25rem;   /* 20px */
  --space-6: 1.5rem;    /* 24px */
  --space-8: 2rem;      /* 32px */
  --space-10: 2.5rem;   /* 40px */
  --space-12: 3rem;     /* 48px */
  --space-16: 4rem;     /* 64px */
  --space-20: 5rem;     /* 80px */
  --space-24: 6rem;     /* 96px */
  --space-32: 8rem;     /* 128px */
}
```

### 间距使用指南

| 元素 | 内边距 | 外边距 |
|------|--------|--------|
| 按钮 | 3 × 6 | 2 |
| 卡片 | 6 | 4 |
| 容器 | - | 0 auto |
| 章节 | - | 16-24 |

---

## 5. 圆角数据库

```css
:root {
  /* 微圆角 - 科技感 */
  --radius-0: 0;
  --radius-1: 0.125rem;  /* 2px */
  --radius-2: 0.25rem;   /* 4px */
  --radius-3: 0.375rem;  /* 6px */
  --radius-4: 0.5rem;    /* 8px */
  --radius-6: 0.75rem;   /* 12px */
  --radius-8: 1rem;      /* 16px */
  --radius-12: 1.5rem;   /* 24px */
  --radius-16: 2rem;     /* 32px */
  --radius-full: 9999px;
}
```

### 圆角使用场景

| 元素 | 圆角值 |
|------|--------|
| 按钮 | radius-4 |
| 输入框 | radius-4 |
| 卡片 | radius-8 |
| 模态框 | radius-12 |
| 头像 | radius-full |

---

## 6. 阴影数据库

```css
:root {
  /* 霓虹发光阴影系统 */
  --shadow-xs: 0 1px 2px rgba(0, 0, 0, 0.5);

  --shadow-sm: 0 1px 3px rgba(0, 0, 0, 0.5),
               0 1px 2px rgba(0, 0, 0, 0.3);

  --shadow-md: 0 4px 6px rgba(0, 0, 0, 0.4),
               0 2px 4px rgba(0, 0, 0, 0.3);

  --shadow-lg: 0 10px 15px rgba(0, 0, 0, 0.4),
               0 4px 6px rgba(0, 0, 0, 0.3);

  --shadow-xl: 0 20px 25px rgba(0, 0, 0, 0.5),
               0 10px 10px rgba(0, 0, 0, 0.3);

  /* 霓虹发光 */
  --glow-purple: 0 0 20px var(--primary-glow),
                 0 0 40px rgba(168, 85, 247, 0.2);

  --glow-pink: 0 0 20px var(--secondary-glow),
              0 0 40px rgba(236, 72, 153, 0.2);

  /* 内发光 */
  --inner-glow: inset 0 1px 0 rgba(255, 255, 255, 0.1);
}
```

---

## 7. 动画数据库

### 苹果式缓动函数

```css
:root {
  /* iOS/macOS 标准缓动 */
  --ease-ios: cubic-bezier(0.25, 0.1, 0.25, 1);
  --ease-ios-in: cubic-bezier(0.42, 0, 1, 1);
  --ease-ios-out: cubic-bezier(0, 0, 0.58, 1);

  /* 弹簧动画 */
  --ease-spring: cubic-bezier(0.175, 0.885, 0.32, 1.275);

  /* 时长 */
  --duration-instant: 100ms;
  --duration-fast: 200ms;
  --duration-normal: 300ms;
  --duration-slow: 500ms;
  --duration-slower: 800ms;
}
```

### 动画预设

```css
/* 淡入 */
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

/* 滑入 */
@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* 缩放淡入 */
@keyframes scaleIn {
  from {
    opacity: 0;
    transform: scale(0.95);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

/* 霓虹脉冲 */
@keyframes neonPulse {
  0%, 100% {
    box-shadow: 0 0 20px var(--primary-glow);
  }
  50% {
    box-shadow: 0 0 40px var(--primary-glow),
                0 0 60px rgba(168, 85, 247, 0.3);
  }
}

/* 渐变流动 */
@keyframes gradientMove {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}
```

---

## 8. 组件样式库

### 霓虹按钮

```css
.btn-neon {
  position: relative;
  padding: var(--space-3) var(--space-6);
  font-family: var(--font-display);
  font-weight: 600;
  font-size: var(--text-base);
  color: var(--text-0);
  background: transparent;
  border: 1px solid var(--border-neon);
  border-radius: var(--radius-4);
  cursor: pointer;
  overflow: hidden;
  transition: all var(--duration-normal) var(--ease-ios);
}

.btn-neon::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, var(--neon-purple), var(--neon-pink));
  opacity: 0;
  transition: opacity var(--duration-normal) var(--ease-ios);
}

.btn-neon:hover {
  border-color: transparent;
  box-shadow: var(--glow-purple);
}

.btn-neon:hover::before {
  opacity: 1;
}

.btn-neon span {
  position: relative;
  z-index: 1;
}
```

### 暗色卡片

```css
.card-dark {
  background: var(--bg-3);
  border: 1px solid var(--border-1);
  border-radius: var(--radius-8);
  padding: var(--space-6);
  transition: all var(--duration-normal) var(--ease-ios);
}

.card-dark:hover {
  background: var(--bg-4);
  border-color: var(--border-2);
  box-shadow: var(--shadow-lg),
              0 0 30px rgba(168, 85, 247, 0.1);
  transform: translateY(-2px);
}
```

### 霓虹文字

```css
.text-neon {
  background: linear-gradient(135deg,
    var(--neon-purple),
    var(--neon-pink),
    var(--neon-cyan));
  background-size: 200% 200%;
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: gradientMove 3s ease infinite;
}
```

---

## 9. 布局模式

### 非对称网格

```css
.layout-asymmetric {
  display: grid;
  grid-template-columns: 1fr 2fr 1fr;
  gap: var(--space-6);
}

@media (max-width: 768px) {
  .layout-asymmetric {
    grid-template-columns: 1fr;
  }
}
```

### 瑞士式对齐

```css
/* 左对齐强边缘 */
.swiss-align {
  text-align: left;
  padding-left: 0;
  border-left: 3px solid var(--neon-purple);
  padding-left: var(--space-4);
}
```

---

## 10. 设计检查清单

### 色彩
- [ ] 使用暗色模式配色
- [ ] 霓虹色作为点缀，不过度使用
- [ ] 文字对比度至少 7:1
- [ ] 边框使用半透明

### 字体
- [ ] 标题用 Space Grotesk
- [ ] 正文用 IBM Plex Sans
- [ ] 字号使用型录比例
- [ ] 行高 1.5-1.6

### 间距
- [ ] 遵循 8px 网格
- [ ] 没有奇数值
- [ ] 元素间呼吸充足

### 动画
- [ ] 使用 iOS 缓动函数
- [ ] 时长 100-500ms
- [ ] 有意义的过渡
- [ ] 减少动作偏好

### 交互
- [ ] 悬停有发光效果
- [ ] 点击有反馈
- [ ] 焦点状态清晰
- [ ] 加载有指示

---

**来源**: ui-ux-pro-max-skill - 数据库驱动的设计系统
