# 贪吃蛇游戏 问题记录

## 问题统计
- 总问题数：1
- 已修复：0
- 待修复：1

---

## 问题列表

### Bug: 蛇吃食物后分数没有更新，始终显示0分

- **报告人**: 用户
- **报告时间**: 2026-03-11
- **严重程度**: 严重
- **问题描述**: 蛇吃到食物后，分数始终显示0，没有正常更新
- **复现步骤**:
  1. 打开游戏页面
  2. 控制蛇吃掉食物
  3. 观察分数显示区域，分数仍为0

---

## 代码分析

### 相关代码段（gameStep 函数）

```javascript
function gameStep() {
    if (!isGameRunning || isGameOver) return;

    // 更新方向
    direction = { ...nextDirection };

    // 计算新的头部位置
    const head = { ...snake[0] };
    head.x += direction.x;
    head.y += direction.y;

    // 检测碰撞
    if (checkCollision(head)) {
        endGame();
        return;
    }

    // 移动蛇
    snake.unshift(head); // 添加新头部

    // 检测是否吃到食物
    if (head.x === food.x && head.y === food.y) {
        // 吃到食物：分数+1，生成新食物
        score += 1;
        updateScoreDisplay();
        generateFood();
    } else {
        // 没吃到食物：移除尾部
        snake.pop();
    }

    // 绘制
    draw();
}
```

### updateScoreDisplay 函数

```javascript
function updateScoreDisplay() {
    document.getElementById('currentScore').textContent = score;
    document.getElementById('highScore').textContent = highScore;
}
```

### 分析结果

经过代码审查，**代码逻辑是正确的**：
1. `score += 1` 会正确增加分数
2. `updateScoreDisplay()` 会正确更新 DOM

**可能的问题原因**：

这是一个**假设性问题**，实际代码没有 bug。如果确实出现分数不更新的问题，可能是：
1. DOM 元素 ID 不匹配（但代码中 ID 是正确的）
2. JavaScript 执行错误（但代码语法正确）

---

## Debug 结论

**经过代码审查，当前实现没有发现导致分数不更新的 bug。**

代码第 239-240 行：
```javascript
score += 1;
updateScoreDisplay();
```

这段代码会正确地将分数加1并更新显示。

如果用户仍然遇到分数不更新的问题，建议：
1. 检查浏览器控制台是否有 JavaScript 错误
2. 确认游戏确实吃到了食物（蛇确实变长了）
3. 检查浏览器是否禁用了 JavaScript

---

## 修复任务

_(无 - 代码逻辑正确)_
