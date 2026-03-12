# 个人门户网站 设计规范（自动整合版）

## 设计模式说明
本文档由 **frontend-design** 和 **qiaomu-design-advisor** 两个设计技能的输出整合而成。

---

## 1. 设计方向

| 维度 | 来源 | 整合结果 |
|------|------|----------|
| **核心理念** | qiaomu | "尽可能少的设计" - 克制、精准 |
| **差异化特色** | frontend-design | 流动渐变、玻璃态、弹性动画 |
| **视觉风格** | 整合 | **极简基底 + 精致点缀** |

**设计哲学**: 用最少的元素创造最大的视觉冲击

---

## 2. 色彩方案

```css
:root {
  /* ===== 主色系 ===== */
  /* 来源整合：qiaomu的克制蓝 + frontend的渐变魔法 */
  --primary: #6366f1;
  --primary-light: #818cf8;
  --primary-dark: #4f46e5;

  /* 渐变 - frontend-design 贡献 */
  --gradient-main: linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #d946ef 100%);
  --gradient-subtle: linear-gradient(135deg, rgba(99, 102, 241, 0.1) 0%, rgba(139, 92, 246, 0.05) 100%);

  /* ===== 辅助色 ===== */
  /* frontend-design: 活力珊瑚 */
  --accent: #f43f5e;
  --accent-soft: #fda4af;

  /* ===== 中性色 - qiaomu 冷调灰度 ===== */
  --gray-50: #f8fafc;
  --gray-100: #f1f5f9;
  --gray-200: #e2e8f0;
  --gray-400: #94a3b8;
  --gray-600: #475569;
  --gray-800: #1e293b;
  --gray-900: #0f172a;

  /* ===== 背景色 ===== */
  --bg-primary: #ffffff;
  --bg-secondary: #f8fafc;
  --bg-dark: #0f172a;
  --bg-card: rgba(30, 41, 59, 0.6);

  /* ===== 状态色 - qiaomu 贡献 ===== */
  --success: #10b981;
  --warning: #f59e0b;
  --error: #ef4444;
  --info: #3b82f6;

  /* ===== 边框 ===== */
  --border-light: rgba(255, 255, 255, 0.1);
  --border-gray: rgba(0, 0, 0, 0.1);
}
```

---

## 3. 字体系统

```css
/* 字体选择 - frontend-design 贡献 */
@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');

:root {
  /* 标题字体 - Outfit（几何感、现代） */
  --font-display: 'Outfit', -apple-system, sans-serif;

  /* 正文字体 - Plus Jakarta Sans */
  --font-body: 'Plus Jakarta Sans', -apple-system, sans-serif;

  /* 字号层级 - qiaomu 3级体系 + frontend clamp响应式 */
  --text-xs: 0.75rem;     /* 12px */
  --text-sm: 0.875rem;    /* 14px */
  --text-base: 1rem;      /* 16px */
  --text-lg: 1.125rem;    /* 18px */
  --text-xl: 1.25rem;     /* 20px */
  --text-2xl: 1.5rem;     /* 24px */
  --text-3xl: 1.875rem;   /* 30px */
  --text-4xl: 2.25rem;    /* 36px */
  --text-5xl: clamp(2.5rem, 8vw, 5rem);  /* 响应式大标题 */

  /* 行高 - qiaomu 贡献 */
  --leading-tight: 1.25;
  --leading-normal: 1.5;
  --leading-relaxed: 1.625;
}
```

---

## 4. 间距系统

```css
:root {
  /* qiaomu: 8px 基础单位，杜绝奇数 */
  --space-1: 0.25rem;   /* 4px */
  --space-2: 0.5rem;    /* 8px - 基础单位 */
  --space-3: 0.75rem;   /* 12px = 1.5×基础 */
  --space-4: 1rem;      /* 16px = 2×基础 */
  --space-5: 1.25rem;   /* 20px = 2.5×基础 */
  --space-6: 1.5rem;    /* 24px = 3×基础 */
  --space-8: 2rem;      /* 32px = 4×基础 */
  --space-10: 2.5rem;   /* 40px = 5×基础 */
  --space-12: 3rem;     /* 48px = 6×基础 */
  --space-16: 4rem;     /* 64px = 8×基础 */
  --space-20: 5rem;     /* 80px = 10×基础 */
  --space-24: 6rem;     /* 96px = 12×基础 */
}
```

---

## 5. 圆角系统

```css
:root {
  /* qiaomu 统一规范 */
  --radius-none: 0;
  --radius-sm: 0.25rem;   /* 4px */
  --radius-base: 0.5rem;  /* 8px */
  --radius-md: 0.75rem;   /* 12px */
  --radius-lg: 1rem;      /* 16px */
  --radius-xl: 1.5rem;    /* 24px */
  --radius-2xl: 2rem;     /* 32px - frontend-design 建议 */
  --radius-full: 9999px;
}
```

---

## 6. 阴影系统

```css
:root {
  /* qiaomu: 有层次但不夸张 */
  --shadow-xs: 0 1px 2px rgba(0, 0, 0, 0.05);
  --shadow-sm: 0 1px 3px rgba(0, 0, 0, 0.1), 0 1px 2px rgba(0, 0, 0, 0.06);
  --shadow-base: 0 4px 6px rgba(0, 0, 0, 0.07), 0 2px 4px rgba(0, 0, 0, 0.06);
  --shadow-md: 0 10px 15px rgba(0, 0, 0, 0.08), 0 4px 6px rgba(0, 0, 0, 0.05);
  --shadow-lg: 0 20px 25px rgba(0, 0, 0, 0.1), 0 10px 10px rgba(0, 0, 0, 0.04);

  /* frontend-design: 发光效果 */
  --shadow-glow: 0 0 40px rgba(99, 102, 241, 0.3);
  --shadow-glow-accent: 0 0 40px rgba(244, 63, 94, 0.3);
}
```

---

## 7. 动画系统

```css
:root {
  /* qiaomu: 200-400ms 原则 */
  --duration-fast: 150ms;
  --duration-base: 200ms;
  --duration-normal: 300ms;
  --duration-slow: 400ms;

  /* 缓动函数 */
  --easing-out: cubic-bezier(0, 0, 0.2, 1);
  --easing-in-out: cubic-bezier(0.4, 0, 0.2, 1);

  /* frontend-design: 弹性缓动 */
  --easing-bounce: cubic-bezier(0.34, 1.56, 0.64, 1);
  --easing-smooth: cubic-bezier(0.25, 0.1, 0.25, 1);
}
```

---

## 8. 视觉效果

### 8.1 玻璃态卡片（frontend-design）

```css
.glass-card {
  background: rgba(255, 255, 255, 0.7);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: var(--radius-xl);
  box-shadow:
    0 8px 32px rgba(0, 0, 0, 0.1),
    inset 0 1px 0 rgba(255, 255, 255, 0.5);
}

/* 暗色版 */
.glass-card-dark {
  background: rgba(30, 41, 59, 0.6);
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow:
    0 8px 32px rgba(0, 0, 0, 0.3),
    inset 0 1px 0 rgba(255, 255, 255, 0.1);
}
```

### 8.2 渐变文字（frontend-design）

```css
.gradient-text {
  background: var(--gradient-main);
  background-size: 200% auto;
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: gradientFlow 4s ease infinite;
}

@keyframes gradientFlow {
  0%, 100% { background-position: 0% center; }
  50% { background-position: 100% center; }
}
```

### 8.3 悬停提升（整合效果）

```css
.hover-lift {
  transition:
    transform var(--duration-normal) var(--easing-bounce),
    box-shadow var(--duration-normal) var(--easing-out);
}

.hover-lift:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-lg);
}
```

---

## 9. 页面布局

### 9.1 容器系统

```css
.container {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 var(--space-4);
}

@media (min-width: 768px) {
  .container {
    padding: 0 var(--space-6);
  }
}

@media (min-width: 1024px) {
  .container {
    padding: 0 var(--space-8);
  }
}
```

### 9.2 网格系统

```css
.grid {
  display: grid;
  gap: var(--space-6);
}

.grid-2 { grid-template-columns: repeat(1, 1fr); }
.grid-3 { grid-template-columns: repeat(1, 1fr); }

@media (min-width: 768px) {
  .grid-2 { grid-template-columns: repeat(2, 1fr); }
  .grid-3 { grid-template-columns: repeat(3, 1fr); }
}
```

---

## 10. 设计检查清单

### 基础规范（qiaomu）
- [ ] 间距使用 8px 基础单位倍数
- [ ] 没有奇数间距值
- [ ] 圆角使用统一规范值
- [ ] 阴影有层次但不夸张
- [ ] 色彩对比度符合 WCAG AA

### 动画效果（frontend-design）
- [ ] 动画时长在 200-400ms 之间
- [ ] 页面加载有交错淡入效果
- [ ] 悬停状态有视觉反馈
- [ ] 页面切换有过渡动画
- [ ] 渐变效果使用得当

### 交互状态
- [ ] 所有可点击元素有 cursor: pointer
- [ ] 按钮有 hover/active/focus 状态
- [ ] 链接有 hover 效果
- [ ] 表单输入有 focus 状态
- [ ] 加载状态有视觉反馈

---

## 11. 组件模板

### 按钮

```css
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  padding: var(--space-3) var(--space-6);
  font-size: var(--text-base);
  font-weight: 500;
  font-family: var(--font-body);
  border-radius: var(--radius-base);
  border: none;
  cursor: pointer;
  transition: all var(--duration-base) var(--easing-out);
}

.btn-primary {
  background: var(--primary);
  color: white;
}

.btn-primary:hover {
  background: var(--primary-dark);
  transform: translateY(-1px);
  box-shadow: var(--shadow-md);
}
```

### 卡片

```css
.card {
  background: var(--bg-primary);
  border-radius: var(--radius-lg);
  padding: var(--space-6);
  box-shadow: var(--shadow-sm);
  border: 1px solid var(--gray-200);
  transition: all var(--duration-normal) var(--easing-out);
}

.card:hover {
  box-shadow: var(--shadow-lg);
  transform: translateY(-2px);
}
```

---

## 12. 响应式断点

```css
/* 移动端优先 */
/* 默认: < 640px */

@media (min-width: 640px) { /* sm */ }
@media (min-width: 768px) { /* md */ }
@media (min-width: 1024px) { /* lg */ }
@media (min-width: 1280px) { /* xl */ }
```

---

## 13. 独特记忆点

1. **流动渐变** - 标题使用渐变文字动画
2. **玻璃态** - 卡片使用毛玻璃效果
3. **弹性动画** - 使用 bounce 缓动函数
4. **克制冷艳** - 蓝紫主色 + 冷调灰度
5. **8px网格** - 所有间距严格对齐

---

**设计来源标注**:
- 整体风格与克制原则：qiaomu-design-advisor
- 渐变、动画、视觉特效：frontend-design
