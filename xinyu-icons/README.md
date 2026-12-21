# 心语 Xinyu 图标包

用来替换网站中 emoji 的一套原创 SVG 图标，共 21 个，覆盖首页、功能体验、匿名树洞、情绪自评、关于我们五个页面。

## 设计规范

| 项目 | 说明 |
|---|---|
| 尺寸 | `viewBox="0 0 64 64"`，默认 64×64，可任意缩放 |
| 风格 | 圆角线条 + 柔和色块，线宽 2.5，圆头圆角 |
| 线条色 | `#2F6F73`（深青） |
| 主填充 | `#CFEBE6`（浅青） |
| 点缀色 | `#FBE3C8`（暖杏） |
| 辅助色 | `#FFFFFF`（白，用于高光和小细节） |

## 图标清单

### 首页（index.html）

| emoji | 位置 | 文件 |
|---|---|---|
| 📝 | 核心功能 · 情绪日记 | `diary.svg` |
| 💬 | 核心功能 · AI 共情回复 | `ai-reply.svg` |
| 📈 | 核心功能 · 趋势与回顾 | `trend.svg` |
| 🌳 | 核心功能 · 匿名树洞 | `treehole.svg` |
| 🧭 | 核心功能 · 心理自评 | `self-check.svg` |
| 🛟 | 核心功能 · 情绪急救包 | `emergency.svg` |
| 🌤️ | 适合谁 · 想更了解自己的人 | `sunny.svg` |
| 🫧 | 适合谁 · 需要被倾听的人 | `bubbles.svg` |
| 🤝 | 适合谁 · 想温暖同行的人 | `together.svg` |

### 功能体验（features.html）

| emoji | 位置 | 文件 |
|---|---|---|
| 🧭 | 更多功能 · 时光轴 | `timeline.svg` |
| ✉️ | 更多功能 · 写给未来 | `future-letter.svg` |
| 👥 | 更多功能 · 好友与私聊 | `friends.svg` |

### 匿名树洞（treehole.html）

| emoji | 位置 | 文件 |
|---|---|---|
| 👥 | 好友与私聊 | `friends.svg` |
| 🌿 | 树洞公约 · 友善表达 | `kind.svg` |
| 🔒 | 树洞公约 · 保护隐私 | `privacy.svg` |
| 🛡️ | 树洞公约 · 不发布有害内容 | `safe.svg` |
| 💛 | 树洞公约 · 危机内容有关怀 | `care.svg` |
| 📮 | 树洞公约 · 举报会被认真处理 | `report.svg` |
| 🧭 | 树洞公约 · 匿名不等于零责任 | `balance.svg` |

### 情绪自评（self-check.html）

| emoji | 位置 | 文件 |
|---|---|---|
| 📆 | 什么时候求助 · 持续时间较长 | `calendar.svg` |
| 🌙 | 什么时候求助 · 影响日常生活 | `moon.svg` |
| 🆘 | 什么时候求助 · 出现危险想法 | `danger.svg` |

### 关于我们（about.html）

| emoji | 位置 | 文件 |
|---|---|---|
| 📝 | 记录情绪 | `diary.svg` |
| 💬 | 被理解 | `ai-reply.svg` |
| 📈 | 看见趋势 | `trend.svg` |

## 使用方法

### 1. 放入项目

把整个 `xinyu-icons` 文件夹放到站点目录下，例如 `images/icons/`。

### 2. 作为图片引用（最简单）

把原来的 emoji 替换成 `<img>`：

```html
<!-- 替换前 -->
<span class="card-icon">📝</span>

<!-- 替换后 -->
<img class="card-icon" src="images/icons/diary.svg" alt="" width="48" height="48">
```

图标只起装饰作用，`alt` 留空即可；如果图标本身要传达信息，请填写文字说明。

### 3. 统一控制大小

```css
.card-icon {
  width: 48px;
  height: 48px;
  display: block;
}
```

### 4. 直接内联（可用 CSS 改色）

把 SVG 文件内容直接粘进 HTML，并把写死的色值换成 CSS 变量：

```css
:root {
  --icon-line: #2F6F73;
  --icon-fill: #CFEBE6;
  --icon-accent: #FBE3C8;
}
```

然后在 SVG 里把 `#2F6F73`、`#CFEBE6`、`#FBE3C8` 分别替换为 `var(--icon-line)`、`var(--icon-fill)`、`var(--icon-accent)`。注意：以 `<img>` 方式引用时 CSS 变量不会生效。

## 修改配色

所有图标只用上面三个色值。想整体换色，用编辑器在 `xinyu-icons` 文件夹内全局搜索替换：

- `#2F6F73` → 你的线条色
- `#CFEBE6` → 你的主填充色
- `#FBE3C8` → 你的点缀色

## 注意事项

- 同一个图标在多处使用时（如 `friends.svg`、`diary.svg`），引用同一个文件即可。
- `emergency.svg`（救生圈）与 `danger.svg`（警示三角）是两个不同含义的图标：前者对应“情绪急救包”，后者对应“出现危险想法”。
- 本包只替换页面文字内容里的 emoji。导航栏 logo、CSS 绘制的色块和圆圈等不在范围内。
