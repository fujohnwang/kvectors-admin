# 故障排查指南

## 常见问题

### 1. 无法连接到 KVectors 服务器

**症状**: 前端显示网络错误或 API 请求失败

**解决方案**:

1. **开发环境**：
   - 确认 KVectors 服务器正在运行：
     ```bash
     curl http://localhost:8080/collections
     ```
   - 检查 Vite 代理配置（`vite.config.js`）：
     ```javascript
     proxy: {
       '/collections': {
         target: 'http://localhost:8080',
         changeOrigin: true,
       }
     }
     ```

2. **生产环境**：
   - 确认静态文件与 API 服务器同源部署
   - 检查服务器路由配置（Nginx 或 Armeria）
   - 确认 API 端点可访问：
     ```bash
     curl http://your-server/collections
     ```

3. **检查浏览器控制台**：
   - 打开开发者工具 (F12) -> Network 标签
   - 查看 API 请求的 URL 是否正确
   - 查看响应状态码和错误信息

### 2. 创建集合失败

**症状**: 点击"创建集合"后返回错误

**可能原因**:

1. **集合名称已存在**
   - 解决：使用不同的集合名称

2. **参数格式错误**
   - 检查 `index-type`、`compression`、`similarity-alg` 的值是否正确
   - 有效值参考 [API.md](./API.md)

3. **服务器配置问题**
   - 检查 KVectors 服务器日志
   - 确认数据目录有写入权限

### 3. 添加向量失败

**症状**: 添加向量时返回 400 错误

**可能原因**:

1. **向量格式错误**
   - 确保向量是有效的 JSON 数组
   - 示例：`[0.1, 0.2, 0.3, 0.4, 0.5]`

2. **集合不存在**
   - 先创建集合再添加向量

3. **记录 ID 为空**
   - `rid` 字段是必填的

4. **元数据格式错误**
   - 元数据必须是有效的 JSON 字符串
   - 示例：`{"key": "value"}`

### 4. 查询向量失败

**症状**: 查询时返回错误或无结果

**可能原因**:

1. **向量格式错误**
   - 同"添加向量失败"

2. **集合为空**
   - 先添加一些向量数据

3. **向量维度不匹配**
   - 查询向量的维度必须与集合中的向量维度一致

### 5. 开发服务器启动失败

**症状**: `npm run dev` 报错

**解决方案**:

1. 清理并重新安装依赖：
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```

2. 检查 Node.js 版本：
   ```bash
   node --version  # 需要 18+
   ```

3. 检查端口占用：
   ```bash
   lsof -i :3000  # macOS/Linux
   netstat -ano | findstr :3000  # Windows
   ```

### 6. 生产构建失败

**症状**: `npm run build` 报错

**解决方案**:

1. 检查环境变量配置：
   ```bash
   cat .env.production
   ```

2. 清理缓存：
   ```bash
   rm -rf dist node_modules/.vite
   npm run build
   ```

## 调试技巧

### 1. 查看网络请求

打开浏览器开发者工具 (F12) -> Network 标签页，查看：
- 请求 URL 是否正确
- 请求方法 (GET/POST/PUT)
- 请求头和请求体
- 响应状态码和响应内容

### 2. 查看控制台日志

打开浏览器开发者工具 (F12) -> Console 标签页，查看：
- JavaScript 错误
- API 调用日志
- 网络错误信息

### 3. 使用 API 测试工具

使用项目提供的 `test-api.html` 独立测试 API：
```bash
open test-api.html
```

### 4. 使用 cURL 测试

直接测试 API 端点：
```bash
# 测试连接
curl -v http://localhost:8080/collections

# 测试创建集合
curl -X POST http://localhost:8080/collections \
  -H "Content-Type: application/json" \
  -d '{"name":"test","index-type":"ANN","compression":"NEVER","similarity-alg":"COSINE","transient":true}'
```

### 5. 检查服务器日志

查看 KVectors 服务器的日志输出，通常包含详细的错误信息。

## 获取帮助

如果以上方法都无法解决问题：

1. 查看 [KVectors OSS Issues](https://github.com/keevol/kvectors-oss/issues)
2. 查看项目 [API 文档](./API.md)
3. 检查 KVectors 服务器文档

## 环境信息收集

报告问题时，请提供以下信息：

```bash
# Node.js 版本
node --version

# npm 版本
npm --version

# 操作系统
uname -a  # macOS/Linux
systeminfo  # Windows

# 浏览器版本
# 在浏览器地址栏输入: chrome://version 或 about:support

# KVectors 服务器版本
curl http://localhost:8080/version  # 如果有此端点
```
