# 更新日志

## [0.2.0] - 2024-12-01

### 新增
- ✅ 集成 KVectors Web API
- ✅ 支持 REST API 通信（替代 gRPC）
- ✅ 同源部署设计（静态文件与 API 同域）
- ✅ 添加 Vite 代理配置（开发环境）
- ✅ 创建 API 测试工具 (test-api.html)
- ✅ 添加完整的 API 文档 (API.md)
- ✅ 添加部署指南 (DEPLOYMENT.md)
- ✅ 添加故障排查指南 (TROUBLESHOOTING.md)
- ✅ 添加主题说明文档 (THEMES.md)

### 改进
- 🔄 重写 `src/services/api.js` 使用相对路径
- 🔄 优化构建配置，支持打包到 JAR
- 🔄 更新项目文档和说明
- 🔄 优化错误处理和用户提示
- 🔄 移除不需要的 gRPC 依赖
- 🔄 移除环境变量配置（使用相对路径）

### API 端点
- `GET /collections` - 列出所有集合
- `POST /collections` - 创建集合（简化配置）
- `PUT /collections` - 创建集合（完整配置）
- `PUT /collections/{name}` - 添加向量
- `POST /collections/{name}` - 查询相似向量

## [0.1.0] - 2024-12-01

### 新增
- ✅ 初始项目搭建
- ✅ Svelte + Vite + Tailwind CSS + DaisyUI
- ✅ 科技感深色主题
- ✅ 多主题切换支持
- ✅ 用户认证（简化版）
- ✅ 集合管理界面
- ✅ 向量添加功能（JSON 数组格式）
- ✅ 向量查询功能
- ✅ 响应式桌面端布局
- ✅ 霓虹发光效果和渐变动画

### 组件
- Login.svelte - 登录页面
- Dashboard.svelte - 主面板
- Navbar.svelte - 导航栏
- CollectionList.svelte - 集合列表
- CollectionDetail.svelte - 集合详情
- CreateCollectionModal.svelte - 创建集合模态框

### 主题
- KVectors (默认) - 自定义深色科技主题
- Business - 专业商务主题
- Synthwave - 复古未来主义
- Cyberpunk - 赛博朋克风格
- Dark - 经典深色主题
