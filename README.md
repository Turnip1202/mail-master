# 📧 全功能智能邮件管家系统

<div align="center">

<picture>
  <source srcset="https://img.shields.io/badge/Node-%3E%3D18.0.0-brightgreen?style=for-the-badge&logo=node.js&logoColor=white" media="(prefers-color-scheme: light)">
  <source srcset="https://img.shields.io/badge/Node-%3E%3D18.0.0-brightgreen?style=for-the-badge&logo=node.js&logoColor=white" media="(prefers-color-scheme: dark)">
  <img src="https://img.shields.io/badge/Node-%3E%3D18.0.0-brightgreen?style=for-the-badge&logo=node.js&logoColor=white" alt="Node.js">
</picture>

[![TypeScript](https://img.shields.io/badge/TypeScript-5.4-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Express](https://img.shields.io/badge/Express-4.18-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![License](https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge)](LICENSE)

**全功能智能邮件管家系统 | 纯本地运行 | 无需数据库**

[功能介绍](#-功能概览) · [快速开始](#-快速开始) · [界面预览](#-界面预览) · [文档中心](#-文档中心) · [更新日志](#-更新日志)

</div>

---

<h2 align="center">🔥 为什么选择全功能智能邮件管家系统？</h2>

<div align="center">

我们在企业通信中面临诸多挑战：多邮箱管理混乱、模板复用率低、附件处理繁琐、发送记录难以追溯...

**全功能智能邮件管家系统** 正是为解决这些痛点而生的新一代邮箱管理工具。

| 传统方式          | 全功能智能邮件管家系统 |
|:------------- |:------------ |
| ❌ 手动登录邮箱发送    | ✅ 一键批量发送     |
| ❌ 每次重复编写邮件内容  | ✅ 模板变量自动替换   |
| ❌ 附件逐一添加容易遗漏  | ✅ 附件统一管理即选即用 |
| ❌ 发送记录无处可查    | ✅ 完整日志随时追溯   |
| ❌ 依赖云服务存在泄露风险 | ✅ 纯本地存储数据安全  |

</div>

---

<h2 align="center">✨ 功能概览</h2>

<div align="center">

| | | |
|:---|:---|:---|
| **📊 可视化仪表盘** | **⚙️ 多邮箱配置管理** | **📝 精美模板系统** |
| 实时统计配置、模板、收件人、附件数据，一目了然 | 支持主流邮箱服务：QQ、163、阿里云、企业邮箱等 | 6套预设精美模板，支持自定义CSS样式 |
| | | |
| **👥 分组收件人管理** | **📎 附件管理系统** | **📜 完整发送日志** |
| 收件人分组管理，支持批量导入导出 | 文件上传、预览、删除，发送时即选即用 | 发送时间、状态、错误信息完整记录 |
| | | |
| **🎨 深色主题设计** | **🔒 本地数据存储** | **⚡ 高性能响应** |
| 现代化UI设计，护眼舒适 | JSON文件存储，无需安装数据库 | Node.js原生驱动，请求毫秒级响应 |

</div>

---

<h2 align="center">🚀 快速开始</h2>

### 📋 环境要求

| 环境      | 版本要求 |
|:------- |:----- |
| Node.js | >= 18.0.0 |
| npm     | >= 8.0.0 |
| 操作系统   | Windows / macOS / Linux |

### 📦 安装步骤

```bash
# 1. 克隆项目
git clone https://github.com/yourusername/mail-master.git
cd mail-master

# 2. 安装依赖
npm install

# 3. 启动服务
npm start
```

> 💡 **提示**：首次启动会自动初始化数据文件，包括默认配置和示例模板。

### 🌐 访问服务

启动成功后，打开浏览器访问：

```
http://localhost:3000
```

---

<h2 align="center">🖥️ 界面预览</h2>

<details>
<summary><b>📊 主页仪表盘</b></summary>

```
┌─────────────────────────────────────────────────────────────────┐
│                                              [🔔] [⚙️] [❓]     │
├─────────┬───────────────────────────────────────────────────────┤
│         │  📊 仪表盘                                              │
│  📊 首页 │───────────────────────────────────────────────────────│
│  ⚙️ 配置 │  今日发送          成功率          模板使用          │
│  📤 发送 │   127              98.4%             2,847           │
│  📝 模板 │                                                       │
│  👥 收件人│  ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐  │
│  📎 附件 │  │📧 配置 │ │📝 模板 │ │👥 收件人│ │📎 附件 │  │
│  📜 日志 │  │   3    │ │   6    │ │  128   │ │   24   │  │
│         │  └─────────┘ └─────────┘ └─────────┘ └─────────┘  │
│         │                                                       │
│         │  📈 最近发送记录                                        │
│         │  ┌───────────────────────────────────────────────┐  │
│         │  │ 🔵 欢迎邮件  │ user1@.. │ ✅ 成功 │ 2分钟前   │  │
│         │  │ 🟡 重要通知  │ user2@.. │ ⚠️ 失败 │ 5分钟前   │  │
│         │  │ 🔵 活动邀请  │ user3@.. │ ✅ 成功 │ 10分钟前  │  │
│         │  └───────────────────────────────────────────────┘  │
└─────────┴───────────────────────────────────────────────────────┘
```
</details>

<details>
<summary><b>📤 发送邮件</b></summary>

```
┌─────────────────────────────────────────────────────────────────┐
│  📤 发送邮件                                                      │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  发件配置  ┌─────────────────────────────┐  [🔄 测试连接]          │
│           │ 阿里云企业邮箱                  │                      │
│           └─────────────────────────────┘                       │
│                                                                  │
│  收件人    ┌─────────────────────────────────────────────────┐    │
│           │  user1@example.com, user2@example.com           │    │
│           └─────────────────────────────────────────────────┘    │
│                                                                  │
│  抄送/密送 ┌──────────────────┐ ┌──────────────────┐             │
│           │                  │ │                  │             │
│           └──────────────────┘ └──────────────────┘             │
│                                                                  │
│  邮件主题 ┌─────────────────────────────────────────────────┐    │
│           │  🎉 欢迎加入我们，{{name}}！                      │    │
│           └─────────────────────────────────────────────────┘    │
│                                                                  │
│  使用模板 ┌─────────────────────────────┐  [变量设置 ▼]            │
│           │ 欢迎邮件                      │                       │
│           └─────────────────────────────┘                       │
│                                                                  │
│  ┌───────────────────────────────────────────────────────────┐   │
│  │ 📄 HTML模式  📝 文本模式                                    │   │
│  ├───────────────────────────────────────────────────────────┤   │
│  │                                                           │   │
│  │  <h1>欢迎加入我们，{{name}}！</h1>                         │   │
│  │  <p>感谢您的注册，今天是{{date}}。</p>                       │   │
│  │                                                           │   │
│  │                     [📎 添加附件]                          │   │
│  └───────────────────────────────────────────────────────────┘   │
│                                                                  │
│                              [ 📤 发送邮件 ]                      │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```
</details>

---

<h2 align="center">📁 项目结构</h2>

```
mail-master/
│
├── src/                              # 源代码目录
│   │
│   ├── client/                       # 前端资源
│   │   ├── index.html               # 主页面
│   │   └── app.js                   # 前端业务逻辑
│   │
│   ├── server/                       # 后端服务
│   │   ├── index.ts                 # 应用入口
│   │   ├── init.ts                  # 数据初始化
│   │   │
│   │   ├── routes/                  # 路由模块
│   │   │   ├── config.ts            # 邮箱配置接口
│   │   │   ├── mail.ts              # 邮件发送接口
│   │   │   ├── templates.ts         # 模板管理接口
│   │   │   ├── recipients.ts        # 收件人管理接口
│   │   │   └── attachments.ts       # 附件管理接口
│   │
│   │   └── utils/                   # 工具函数
│   │       ├── storage.ts           # JSON数据存储
│   │       └── mailer.ts            # Nodemailer封装
│   │
│   └── shared/                      # 共享类型定义
│       └── types.ts                 # TypeScript接口
│
├── data/                             # 📍 数据存储目录 (本地)
│   ├── config.json                  # 邮箱配置
│   ├── templates.json               # 邮件模板
│   ├── recipients.json              # 收件人
│   ├── groups.json                  # 收件人分组
│   ├── attachments.json             # 附件索引
│   └── logs.json                    # 发送日志
│
├── uploads/                          # 📍 上传文件存储 (本地)
│
├── .gitignore                        # Git忽略配置
├── package.json                      # 项目配置
├── tsconfig.json                     # TypeScript配置
└── README.md                         # 项目文档
```

---

<h2 align="center">🛠️ 技术架构</h2>

<div align="center">

```mermaid
graph TB
    subgraph Client ["前端"]
        HTML[HTML5]
        CSS[Bootstrap 5]
        JS[Vanilla JavaScript]
    end

    subgraph Server ["后端"]
        EXP[Express.js]
        NOD[Nodemailer]
        MUL[Multer]
        ICON[Iconv-Lite]
    end

    subgraph Storage ["数据层"]
        JSON[(JSON Files)]
    end

    HTML --> JS
    CSS --> JS
    JS -->|HTTP API| EXP
    EXP --> NOD
    EXP --> MUL
    MUL --> ICON
    EXP --> JSON
    NOD -->|SMTP| Internet[(Internet)]
```

### 技术选型

| 分类 | 技术 | 版本 | 说明 |
|:---|:---|:---|:---|
| **运行时** | Node.js | 18+ | JavaScript运行时 |
| **语言** | TypeScript | 5.4 | 类型安全 |
| **框架** | Express | 4.18 | 轻量Web框架 |
| **邮件** | Nodemailer | 6.9 | 专业邮件发送 |
| **上传** | Multer | 1.4 | 文件上传处理 |
| **编码** | Iconv-Lite | 0.7 | 中文编码转换 |
| **前端** | Bootstrap | 5.3 | UI框架 |

</div>

---

<h2 align="center">📖 文档中心</h2>

<details>
<summary><b>📧 邮箱配置说明</b></summary>

#### 支持的邮箱类型

| 邮箱服务商 | SMTP服务器 | 端口 | 加密 |
|:---|:---|:---|:---|
| 阿里云企业邮箱 | smtp.qiye.aliyun.com | 465 (SSL) | ✅ |
| 腾讯企业邮箱 | smtp.exmail.qq.com | 465 (SSL) | ✅ |
| 163邮箱 | smtp.163.com | 465 (SSL) | ✅ |
| QQ邮箱 | smtp.qq.com | 465 (SSL) | ✅ |
| Gmail | smtp.gmail.com | 587 (TLS) | ✅ |

#### 配置示例

```json
{
  "name": "阿里云企业邮箱",
  "smtpHost": "smtp.qiye.aliyun.com",
  "smtpPort": 465,
  "smtpSecure": true,
  "username": "your@company.com",
  "password": "yourpassword",
  "fromEmail": "your@company.com",
  "fromName": "公司名称",
  "description": "用于发送营销邮件"
}
```

</details>

<details>
<summary><b>📝 模板变量语法</b></summary>

#### 基础语法

```
{{variableName}}
```

#### 支持的变量类型

| 类型 | 示例 | 说明 |
|:---|:---|:---|
| 用户名 | `{{name}}` | 收件人姓名 |
| 公司 | `{{company}}` | 公司名称 |
| 日期 | `{{date}}` | 发送日期 |
| 链接 | `{{actionUrl}}` | 可跳转URL |

#### 使用示例

```html
<!-- 原文模板 -->
<h1>欢迎加入{{company}}，{{name}}！</h1>
<p>感谢您的注册，日期：{{date}}</p>
<a href="{{actionUrl}}">立即激活</a>

<!-- 渲染结果 -->
<h1>欢迎加入示例公司，张三！</h1>
<p>感谢您的注册，日期：2024-01-15</p>
<a href="https://example.com/active/abc123">立即激活</a>
```

</details>

<details>
<summary><b>📎 附件使用指南</b></summary>

#### 上传附件

1. 进入「附件管理」页面
2. 点击「上传附件」按钮
3. 选择文件（支持拖拽）
4. 等待上传完成

#### 发送时添加附件

1. 在「发送邮件」页面
2. 点击「选择已有附件」
3. 在弹窗中勾选所需附件
4. 点击「确认选择」
5. 附件将显示在表单中

> ⚠️ **注意**：附件文件存储在 `uploads/` 目录，请定期备份。

</details>

<details>
<summary><b>🔧 常见问题</b></summary>

#### Q: 邮件发送失败怎么办？

**A:** 检查以下几点：
1. 邮箱配置是否正确
2. SMTP服务是否开启
3. 账户密码是否正确
4. 是否有IP限制

#### Q: 中文文件名乱码？

**A:** 系统已内置编码转换，如仍有问题请提交Issue。

#### Q: 如何备份数据？

**A:** 只需备份 `data/` 和 `uploads/` 两个目录即可。

#### Q: 能同时使用多个邮箱账号吗？

**A:** 可以！在配置管理中添加多个邮箱配置，发送时选择即可。

</details>

---

<h2 align="center">📝 更新日志</h2>

<details>
<summary><b>📌 v1.0.0 (2024-01-15)</b></summary>

### 🎉 首次发布

- ✅ 可视化邮箱配置管理
- ✅ 邮件模板系统
- ✅ 收件人分组管理
- ✅ 附件上传与管理
- ✅ 发送日志记录
- ✅ 深色主题界面
- ✅ 本地JSON数据存储

</details>

---

<h2 align="center">🤝 贡献指南</h2>

我们欢迎任何形式的贡献！

### 🐛 Bug反馈

请通过 [GitHub Issues](https://github.com/yourusername/mail-master/issues) 提交，包含以下信息：

- 复现步骤
- 预期行为
- 实际行为
- 环境信息

### 💡 功能建议

欢迎提交 Feature Request，我们会认真评估每一项建议。

### 🔧 代码贡献

```bash
# 1. Fork 本仓库
# 2. 创建特性分支
git checkout -b feature/AmazingFeature

# 3. 提交更改
git commit -m 'Add AmazingFeature'

# 4. 推送分支
git push origin feature/AmazingFeature

# 5. 创建 Pull Request
```

---

<h2 align="center">📄 许可证</h2>

<div align="center">

本项目基于 [MIT License](LICENSE) 开源。

```
MIT License

Copyright (c) 2024 全功能智能邮件管家系统

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
```

</div>

---

<h2 align="center">🙏 致谢</h2>

<div align="center">

<a href="https://nodejs.org/" target="_blank">
  <img src="https://img.shields.io/badge/Node.js-18+-339933?style=for-the-badge&logo=node.js&logoColor=white" height="32" alt="Node.js">
</a>
<a href="https://www.typescriptlang.org/" target="_blank">
  <img src="https://img.shields.io/badge/TypeScript-5.4-3178C6?style=for-the-badge&logo=typescript&logoColor=white" height="32" alt="TypeScript">
</a>
<a href="https://expressjs.com/" target="_blank">
  <img src="https://img.shields.io/badge/Express-4.18-000000?style=for-the-badge&logo=express&logoColor=white" height="32" alt="Express">
</a>
<a href="https://nodemailer.com/" target="_blank">
  <img src="https://img.shields.io/badge/Nodemailer-6.9-24B47E?style=for-the-badge&logo=nodemailer&logoColor=white" height="32" alt="Nodemailer">
</a>

<br><br>

**如果这个项目对你有帮助，请给我们一个 ⭐**

Made with ❤️ by [Your Name]

</div>
