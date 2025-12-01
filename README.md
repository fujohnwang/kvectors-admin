# KVectors Admin

基于 Svelte + DaisyUI 的 KVectors 向量数据库管理前端。

> 🚀 **同源部署设计** - 构建后的静态文件可直接打包到 KVectors JAR 中

## 📚 快速导航

- [⚡ 快速开始](./QUICKSTART.md) - 5 分钟上手指南
- [📖 API 文档](./API.md) - 完整的 API 接口说明
- [🚀 部署指南](./DEPLOYMENT.md) - 详细的部署步骤
- [🎨 主题说明](./THEMES.md) - 主题配置和自定义
- [🔧 故障排查](./TROUBLESHOOTING.md) - 常见问题解决
- [📊 项目总结](./SUMMARY.md) - 完整的项目概览
- [⚙️ Armeria 配置](./armeria-config-example.scala) - 服务器配置示例

## 功能特性

- 🔐 简单的认证授权
- 📊 集合管理（列表、创建）
- ➕ 向量添加（JSON 数组格式）
- 🔍 向量查询（支持阈值和 Top K）
- 🎨 现代化桌面端 UI（DaisyUI + Tailwind CSS）
- 📐 全屏布局，充分利用桌面空间
- 📊 实时查询结果展示
- 🌌 科技感深色主题（支持多主题切换）
- ✨ 霓虹发光效果和渐变动画

## 技术栈

- Svelte 4
- Vite
- Tailwind CSS
- DaisyUI
- gRPC (待集成)

## 快速开始

### 前置要求

1. **Node.js** 18+ 
2. **KVectors 服务器** 运行在 `http://localhost:8080`

### 开发模式

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

访问 http://localhost:3000

开发环境会自动代理 API 请求到 `http://localhost:8080`。

### 构建生产版本

```bash
npm run build
```

构建后的静态文件输出到 `dist/` 目录。

### 部署

本应用设计为与 KVectors API 服务器**同源部署**，有以下部署方式：

1. **打包到 Java JAR**（推荐）- 将 `dist/` 目录内容打包到 KVectors JAR 的 `resources/webroot/`
2. **Nginx 反向代理** - 使用 Nginx 同时提供静态文件和代理 API
3. **独立 HTTP 服务器** - 用于开发测试

详细部署说明请参考 [DEPLOYMENT.md](./DEPLOYMENT.md)

## 项目结构

```
├── src/
│   ├── components/              # Svelte 组件
│   │   ├── Login.svelte        # 登录页面
│   │   ├── Dashboard.svelte    # 主面板
│   │   ├── Navbar.svelte       # 导航栏
│   │   ├── CollectionList.svelte      # 集合列表
│   │   ├── CollectionDetail.svelte    # 集合详情
│   │   └── CreateCollectionModal.svelte  # 创建集合模态框
│   ├── stores/                 # Svelte stores
│   │   ├── auth.js            # 认证状态
│   │   └── collections.js     # 集合状态
│   ├── services/               # API 服务
│   │   └── api.js             # Web API 客户端
│   ├── App.svelte              # 根组件
│   ├── main.js                 # 入口文件
│   └── app.css                 # 全局样式（含科技感效果）
├── index.html                   # HTML 模板
├── vite.config.js              # Vite 配置（含代理）
├── tailwind.config.js          # Tailwind 配置（含自定义主题）
├── svelte.config.js            # Svelte 配置
├── postcss.config.js           # PostCSS 配置
├── package.json                # 项目依赖
├── .env.development            # 开发环境变量
├── .env.production             # 生产环境变量
├── .env.example                # 环境变量示例
├── test-api.html               # API 测试工具
├── API.md                      # API 文档
├── THEMES.md                   # 主题说明
├── TROUBLESHOOTING.md          # 故障排查
└── README.md                   # 项目说明
```

## 向量格式说明

向量数据使用 **JSON 数组格式**：

```json
[0.1, 0.2, 0.3, 0.4, 0.5]
```

元数据使用 **JSON 对象格式**：

```json
{
  "title": "示例文档",
  "category": "技术",
  "tags": ["AI", "向量数据库"]
}
```

## API 集成说明

本项目使用 **KVectors Web API** 进行通信，设计为与 API 服务器**同源部署**。

### API 端点

基于 [KVectors OSS Web API](https://github.com/keevol/kvectors-oss/tree/master/src/main/scala/com/keevol/kvectors/api/webapi) 实现：

**数据库级别操作：**
- `GET /collections` - 列出所有集合
- `POST /collections` - 创建集合（简化配置）
- `PUT /collections` - 创建集合（完整 JSON 配置）

**集合级别操作：**
- `PUT /collections/{name}` - 添加向量
- `POST /collections/{name}` - 查询相似向量

### 同源部署

应用使用**相对路径**访问 API，无需配置 API 地址。构建后的静态文件应与 API 服务器部署在同一域名和端口下。

**开发环境**：Vite 自动代理 API 请求到 `http://localhost:8080`

**生产环境**：静态文件与 API 服务器同源部署（如打包到 JAR 或通过 Nginx 代理）

详细部署说明请参考：
- [DEPLOYMENT.md](./DEPLOYMENT.md) - 完整部署指南
- [armeria-config-example.scala](./armeria-config-example.scala) - Armeria 配置示例

## 主题

项目默认使用 **KVectors** 自定义深色科技主题。

支持的主题：
- KVectors (默认) - 自定义深色科技主题
- Business - 专业商务主题
- Synthwave - 复古未来主义
- Cyberpunk - 赛博朋克风格
- Dark - 经典深色主题

点击导航栏右上角的"主题"按钮即可切换。详见 [THEMES.md](./THEMES.md)

## 默认登录

- 用户名：任意
- 密码：任意

（实际项目中需要实现真实的认证逻辑）

## API 测试

项目包含一个独立的 API 测试工具 `test-api.html`，可以直接在浏览器中打开测试 KVectors API 连接。

```bash
# 在浏览器中打开
open test-api.html
```

或者使用 cURL 测试：

```bash
# 列出集合
curl http://localhost:8080/collections

# 创建集合
curl -X POST http://localhost:8080/collections \
  -H "Content-Type: application/json" \
  -d '{"name":"test","index-type":"ANN","compression":"NEVER","similarity-alg":"COSINE","transient":true}'
```

详细 API 文档请参考 [API.md](./API.md)

## 待办事项

- [x] 集成 Web API
- [ ] 实现真实的认证授权
- [ ] 添加集合删除功能
- [ ] 添加向量删除功能
- [ ] 添加批量导入功能
- [ ] 添加数据可视化
- [ ] 添加更完善的错误处理
- [ ] 添加单元测试
- [ ] 添加 API 健康检查

## License

MIT
