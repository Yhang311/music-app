<div align="center">
<h1>Aurora Music</h1>
<p>iOS 风格的音乐播放器应用</p>
</div>

## 简介

Aurora Music 是一款精美的音乐播放器应用，采用 Apple Music iOS 风格设计。基于 React 19、TypeScript 和 Vite 构建，提供流畅的音乐播放体验。

## 功能特性

- **iOS 风格界面** - 高度仿真的 Apple Music 设计美学
- **双播放器模式** - 全屏沉浸式播放器 + 底部迷你播放器
- **智能搜索** - 支持按歌曲、艺人、专辑实时搜索
- **播放历史** - 自动记录最近播放的歌曲
- **完整播放控制** - 播放/暂停、上一曲/下一曲、进度条拖拽
- **深色模式** - 支持浅色/深色主题切换
- **响应式设计** - 移动端优先的布局适配

## 技术栈

| 技术 | 版本 | 用途 |
|------|------|------|
| React | 19.2.4 | UI 框架 |
| TypeScript | 5.8.2 | 类型安全 |
| Vite | 6.2.0 | 构建工具 |
| Tailwind CSS | CDN | 样式框架 |
| Material Symbols | - | 图标库 |

## 快速开始

### 前置要求

- Node.js (推荐 v18 或更高版本)
- npm 或 yarn 包管理器

### 安装步骤

```bash
# 1. 克隆项目
git clone <repository-url>
cd gemini-music

# 2. 安装依赖
npm install

# 3. 启动开发服务器
npm run dev

# 4. 在浏览器中打开
# http://localhost:3000
```

### 构建生产版本

```bash
npm run build
npm run preview
```

## 项目结构

```
gemini-music/
├── components/              # React 组件目录
│   ├── SearchView.tsx      # 搜索页面组件
│   ├── LibraryView.tsx     # 资料库页面组件
│   ├── NowPlaying.tsx      # 全屏播放器组件
│   ├── MiniPlayer.tsx      # 迷你播放器组件
│   └── TabBar.tsx          # 底部导航栏组件
├── App.tsx                  # 主应用组件（状态管理）
├── index.tsx                # 应用入口文件
├── types.ts                 # TypeScript 类型定义
├── constants.tsx            # 常量和模拟数据
├── vite.config.ts           # Vite 构建配置
├── tsconfig.json            # TypeScript 编译配置
├── index.html               # HTML 模板
├── package.json             # 项目依赖配置
└── README.md                # 项目说明文档
```

## 组件说明

### App.tsx
主应用组件，负责全局状态管理：
- 当前视图切换（搜索/资料库）
- 播放状态控制
- 最近播放记录管理
- 播放进度计时

### SearchView.tsx
搜索页面组件：
- 实时搜索过滤
- 热门歌曲展示
- 搜索结果显示

### LibraryView.tsx
资料库页面组件：
- 最近播放列表展示
- 空状态提示

### NowPlaying.tsx
全屏播放器组件：
- 专辑封面展示
- 播放进度控制
- 播放控制按钮
- 音量调节

### MiniPlayer.tsx
迷你播放器组件：
- 底部悬浮播放条
- 快速播放控制
- 展开全屏播放器

### TabBar.tsx
底部导航栏组件：
- 视图切换（资料库/搜索）
- 激活状态指示

## 开发指南

### 类型定义

项目中的核心类型定义在 `types.ts` 文件中：

```typescript
interface Song {
  id: string;
  title: string;
  artist: string;
  album: string;
  coverUrl: string;
  duration: number;
}

type ViewState = 'search' | 'library';
```

### 修改模拟数据

默认的歌曲数据存储在 `constants.tsx` 文件的 `MOCK_SONGS` 常量中，可以根据需要修改。

### 样式自定义

项目使用 Tailwind CSS，主题配置在 `index.html` 中的 Tailwind 配置部分：

```javascript
tailwind.config = {
  theme: {
    extend: {
      colors: {
        primary: "#FF2D55",
        iosBlue: "#007AFF",
        backgroundLight: "#f6f6f8",
        backgroundDark: "#101622",
      }
    }
  }
}
```

## 待实现功能

以下是计划中尚未实现的功能：

- [ ] 真实音频播放（当前为模拟播放）
- [ ] 歌词显示和同步
- [ ] 播放列表管理
- [ ] 本地数据持久化
- [ ] 用户偏好设置
- [ ] 更多主题和自定义选项

## 浏览器支持

| 浏览器 | 支持版本 |
|--------|----------|
| Chrome | 最新版本 |
| Firefox | 最新版本 |
| Safari | 最新版本 |
| Edge | 最新版本 |

## 许可证

本项目采用 MIT 许可证。

## 贡献

欢迎提交 Issue 和 Pull Request！

---

<div align="center">
<p>React + TypeScript + Vite</p>
</div>
