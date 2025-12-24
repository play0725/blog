# 个人博客网站（飞书多维表格驱动）

这是一个基于飞书多维表格驱动的个人博客网站，使用前端技术栈开发，无需后端服务器即可运行。

## 功能特点

### MVP版本
- ✅ 从飞书多维表格获取博客文章数据
- ✅ 博客文章列表展示
- ✅ 文章详情页面
- ✅ 基本的响应式设计
- ✅ 支持文章分类和标签

### 未来计划
- 🔄 文章搜索功能
- 🔄 评论系统
- 🔄 文章归档功能
- 🔄 主题切换
- 🔄 RSS订阅

## 技术栈

- **前端框架**: 原生HTML/CSS/JavaScript
- **构建工具**: Node.js + Vite
- **API**: 飞书多维表格API
- **样式**: CSS3 (Flexbox + Grid)

## 安装和配置

### 1. 克隆或下载项目

```bash
git clone <repository-url>
cd wenku
```

### 2. 安装依赖

```bash
npm install
```

### 3. 配置飞书多维表格

#### 3.1 创建飞书多维表格

1. 登录飞书，创建一个新的多维表格
2. 设置以下列：
   - `标题` (单行文本)
   - `内容` (多行文本)
   - `发布日期` (日期)
   - `分类` (单选)
   - `标签` (多选)
   - `封面图片` (附件)
   - `状态` (单选: 已发布/草稿)

#### 3.2 获取API凭证

1. 进入飞书开发者平台: https://open.feishu.cn/
2. 创建一个新的应用
3. 开启「多维表格」API权限
4. 获取 `App ID` 和 `App Secret`
5. 获取多维表格的 `Spreadsheet ID` 和 `Table ID`

#### 3.3 配置项目

在 `config/config.js` 文件中填写以下配置：

```javascript
export default {
  appId: '你的App ID',
  appSecret: '你的App Secret',
  spreadsheetId: '你的Spreadsheet ID',
  tableId: '你的Table ID'
};
```

## 开发和构建

### 开发模式

```bash
npm run dev
```

### 生产构建

```bash
npm run build
```

## 使用说明

1. 在飞书多维表格中添加博客文章
2. 确保文章状态设置为「已发布」
3. 访问博客网站，即可看到从飞书多维表格同步的文章

## 项目结构

```
wenku/
├── public/              # 静态资源
├── src/
│   ├── js/            # JavaScript文件
│   │   ├── api.js     # 飞书API调用
│   │   ├── app.js     # 主应用逻辑
│   │   └── utils.js   # 工具函数
│   ├── css/           # CSS样式
│   │   ├── main.css   # 主样式文件
│   │   └── reset.css  # 重置样式
│   └── index.html     # 主HTML文件
├── config/            # 配置文件
│   └── config.js      # 飞书API配置
├── package.json       # 项目配置
└── readme.md          # 项目说明
```

## 许可证

MIT License
