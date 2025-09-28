# EngCoach - 英语口语训练助手

一个基于 Taro 框架开发的英语口语训练应用，支持多端运行（微信小程序、H5、App等）。

## 技术栈

- **框架**: Taro 4.1.7
- **前端**: React 18 + TypeScript
- **样式**: Sass
- **构建工具**: Vite
- **包管理**: npm

## 项目特性

- 🎯 **智能评估**: AI 驱动的发音评估系统
- 📚 **丰富内容**: 涵盖日常对话、商务英语等场景
- 📈 **进度跟踪**: 实时记录学习进度和提升轨迹
- 📱 **多端支持**: 支持微信小程序、H5、App 等多平台

## 开发环境

### 安装依赖

```bash
npm install
```

### 开发模式

```bash
# 微信小程序
npm run dev:weapp

# H5
npm run dev:h5

# 支付宝小程序
npm run dev:alipay
```

### 构建

```bash
# 微信小程序
npm run build:weapp

# H5
npm run build:h5
```

## 项目结构

```
src/
├── app.tsx                 # 应用入口
├── app.config.ts          # 应用配置
├── app.scss               # 全局样式
├── pages/                 # 页面
│   └── index/             # 首页
├── components/            # 组件
├── styles/                # 样式文件
│   ├── variables.scss     # 样式变量
│   └── mixins.scss        # 样式混合
├── utils/                 # 工具函数
└── types/                 # 类型定义
```

## 开始使用

1. 克隆项目
2. 安装依赖: `npm install`
3. 启动开发: `npm run dev:weapp`
4. 使用微信开发者工具打开 `dist` 目录

## 许可证

MIT License
