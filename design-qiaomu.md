# 个人门户网站 设计方案（Qiaomu Design Advisor版）

## 诊断

传统个人网站常见问题：
- **层级混乱**: 信息堆砌，没有主次
- **呼吸不足**: 内容过密，缺少留白
- **噪音干扰**: 装饰过度，分散注意力
- **认知负担**: 导航复杂，用户需要思考

---

## 方案

### A. 渐进优化（1-2小时）
- 调整字号层级和行高
- 统一间距为 8px 倍数
- 简化色彩为单一主色 + 灰度
- 代价：快速见效，但缺乏记忆点

### B. 结构重塑（半天）
- 重新设计导航结构
- 优化信息层级
- 建立组件系统
- 代价：需要重构，但有长期价值

### C. 理想方案（1天）⭐ 推荐
- 从零开始，贯彻 Rams 十诫
- 追求"尽可能少的设计"
- 每个像素都有意义
- 代价：投入时间，但获得极致体验

---

## 设计系统

### 1. 色彩 - 克制的美

```css
:root {
  /* 单一主色 - 有深度的蓝 */
  --primary-50: #eef2ff;
  --primary-100: #e0e7ff;
  --primary-500: #6366f1;
  --primary-600: #4f46e5;
  --primary-900: #312e81;

  /* 灰度 - 冷调中性 */
  --gray-50: #f8fafc;
  --gray-100: #f1f5f9;
  --gray-200: #e2e8f0;
  --gray-400: #94a3b8;
  --gray-600: #475569;
  --gray-800: #1e293b;
  --gray-900: #0f172a;

  /* 语义色 */
  --success: #10b981;
  --warning: #f59e0b;
  --error: #ef4444;

  /* 背景 */
  --bg-primary: #ffffff;
  --bg-secondary: #f8fafc;
  --bg-tertiary: #f1f5f9;
}
```

### 2. 字体 - 清晰的层级

```css
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');

:root {
  --font-sans: 'Inter', -apple-system, sans-serif;

  /* 字号 - 3级标题体系 */
  --text-xs: 0.75rem;    /* 12px */
  --text-sm: 0.875rem;   /* 14px */
  --text-base: 1rem;     /* 16px */
  --text-lg: 1.125rem;   /* 18px */
  --text-xl: 1.25rem;    /* 20px */
  --text-2xl: 1.5rem;    /* 24px */
  --text-3xl: 1.875rem;  /* 30px */
  --text-4xl: 2.25rem;   /* 36px */
  --text-5xl: 3rem;      /* 48px */

  /* 行高 */
  --leading-tight: 1.25;
  --leading-normal: 1.5;
  --leading-relaxed: 1.625;
}
```

### 3. 间距 - 8px 基础单位

```css
:root {
  --spacing-0: 0;
  --spacing-1: 0.25rem;  /* 4px */
  --spacing-2: 0.5rem;   /* 8px - 基础 */
  --spacing-3: 0.75rem;  /* 12px */
  --spacing-4: 1rem;     /* 16px = 2×基础 */
  --spacing-5: 1.25rem;  /* 20px */
  --spacing-6: 1.5rem;   /* 24px = 3×基础 */
  --spacing-8: 2rem;     /* 32px = 4×基础 */
  --spacing-10: 2.5rem;  /* 40px = 5×基础 */
  --spacing-12: 3rem;    /* 48px = 6×基础 */
  --spacing-16: 4rem;    /* 64px = 8×基础 */
  --spacing-20: 5rem;    /* 80px = 10×基础 */
  --spacing-24: 6rem;    /* 96px = 12×基础 */
}
```

### 4. 圆角 - 统一规范

```css
:root {
  --radius-none: 0;
  --radius-sm: 0.25rem;   /* 4px */
  --radius-base: 0.5rem;  /* 8px */
  --radius-md: 0.75rem;   /* 12px */
  --radius-lg: 1rem;      /* 16px */
  --radius-xl: 1.5rem;    /* 24px */
  --radius-full: 9999px;
}
```

### 5. 阴影 - 有层次但不夸张

```css
:root {
  --shadow-xs: 0 1px 2px rgba(0, 0, 0, 0.05);
  --shadow-sm: 0 1px 3px rgba(0, 0, 0, 0.1),
               0 1px 2px rgba(0, 0, 0, 0.06);
  --shadow-base: 0 4px 6px rgba(0, 0, 0, 0.07),
                  0 2px 4px rgba(0, 0, 0, 0.06);
  --shadow-md: 0 10px 15px rgba(0, 0, 0, 0.08),
               0 4px 6px rgba(0, 0, 0, 0.05);
  --shadow-lg: 0 20px 25px rgba(0, 0, 0, 0.1),
               0 10px 10px rgba(0, 0, 0, 0.04);
}
```

### 6. 动画 - 200-400ms 原则

```css
:root {
  --duration-fast: 150ms;
  --duration-base: 200ms;
  --duration-normal: 300ms;
  --duration-slow: 400ms;

  --easing-linear: linear;
  --easing-in: cubic-bezier(0.4, 0, 1, 1);
  --easing-out: cubic-bezier(0, 0, 0.2, 1);
  --easing-in-out: cubic-bezier(0.4, 0, 0.2, 1);
  --easing-bounce: cubic-bezier(0.68, -0.55, 0.265, 1.55);
}
```

---

## 组件设计

### 按钮

```css
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-2);
  padding: var(--spacing-3) var(--spacing-6);
  font-size: var(--text-base);
  font-weight: 500;
  border-radius: var(--radius-base);
  border: none;
  cursor: pointer;
  transition: all var(--duration-base) var(--easing-out);
}

.btn-primary {
  background: var(--primary-600);
  color: white;
}

.btn-primary:hover {
  background: var(--primary-900);
  transform: translateY(-1px);
  box-shadow: var(--shadow-md);
}

.btn-ghost {
  background: transparent;
  color: var(--gray-600);
  border: 1px solid var(--gray-200);
}

.btn-ghost:hover {
  background: var(--bg-tertiary);
}
```

### 卡片

```css
.card {
  background: var(--bg-primary);
  border-radius: var(--radius-lg);
  padding: var(--spacing-6);
  box-shadow: var(--shadow-sm);
  border: 1px solid var(--gray-100);
  transition: all var(--duration-normal) var(--easing-out);
}

.card:hover {
  box-shadow: var(--shadow-lg);
  transform: translateY(-2px);
}
```

---

## 页面布局

### 8px 网格对齐

所有元素的间距、内边距、外边距都遵循 8px 基础单位：

```
┌─────────────────────────────────────┐
│         nav (64px = 8×8)           │
├─────────────────────────────────────┤
│                                     │
│  ┌──────┐  ┌──────┐  ┌──────┐     │
│  │ 16px │  │ 16px │  │ 16px │     │
│  │ gap  │  │ gap  │  │ gap  │     │
│  └──────┘  └──────┘  └──────┘     │
│                                     │
│           padding: 24px             │
├─────────────────────────────────────┤
│         footer (64px)               │
└─────────────────────────────────────┘
```

---

## 设计检查清单

### Rams 十诫检查

- [ ] **创新**: 有新的交互方式吗？
- [ ] **实用**: 每个元素都有功能吗？
- [ ] **美观**: 比例和谐吗？
- [ ] **易懂**: 用户能立即理解吗？
- [ ] **克制**: 去掉了所有不必要的吗？
- [ ] **诚实**: 没有虚假承诺吗？
- [ ] **持久**: 设计能经受时间考验吗？
- [ ] **细致**: 每个细节都考虑到了吗？
- [ ] **环保**: 代码轻量高效吗？
- [ ] **少设计**: 这是更简单的方案吗？

### 技术检查

- [ ] 间距全部是 8px 倍数
- [ ] 没有奇数间距
- [ ] 动画时长在 200-400ms
- [ ] 圆角统一使用规范值
- [ ] 对比度符合 WCAG AA
- [ ] 所有状态都有设计
- [ ] 响应式正常工作

---

## 推荐执行

**选择方案 C - 理想方案**

理由：
1. 个人网站是自己的门面，值得投入
2. 一次做好，长期受益
3. 建立可复用的设计系统
4. 追求极致体验是值得的

**预计时间**: 1 天完整实现

---

**来源**: qiaomu-design-advisor - Jobs 直觉 + Rams 纯粹主义
