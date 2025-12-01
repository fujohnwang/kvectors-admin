# 快速开始指南

## 🎯 5 分钟上手

### 前置条件

- ✅ Node.js 18+
- ✅ KVectors 服务器运行在 `http://localhost:8080`

### 开发模式

```bash
# 1. 克隆项目
git clone <repository-url>
cd kvectors-admin

# 2. 安装依赖
npm install

# 3. 启动开发服务器
npm run dev

# 4. 打开浏览器
# 访问 http://localhost:3000
```

### 生产部署

```bash
# 1. 构建
npm run build

# 2. 部署到 KVectors JAR
./build-and-copy.sh /path/to/kvectors-oss

# 或手动复制
cp -r dist/* /path/to/kvectors-oss/src/main/resources/webroot/

# 3. 构建 JAR
cd /path/to/kvectors-oss
mvn clean package

# 4. 运行
java -jar target/kvectors-oss-*.jar

# 5. 访问
# http://localhost:8080/
```

## 📖 使用流程

### 1. 登录

- 用户名：任意
- 密码：任意
- （演示模式，实际项目需实现真实认证）

### 2. 创建集合

1. 点击左侧 "新建" 按钮
2. 填写集合名称
3. 选择配置：
   - 索引类型：ANN（推荐）或 NO
   - 压缩方式：NEVER、ZSTD 或 LZ4
   - 相似度算法：COSINE、DOT_PRODUCT 或 EUCLIDEAN
4. 点击 "创建集合"

### 3. 添加向量

1. 从左侧选择一个集合
2. 点击 "添加向量" 标签
3. 输入向量（JSON 数组格式）：
   ```json
   [0.1, 0.2, 0.3, 0.4, 0.5]
   ```
4. 输入记录 ID：`record_001`
5. （可选）输入元数据：
   ```json
   {"title": "示例文档", "category": "技术"}
   ```
6. 点击 "添加向量"

### 4. 查询向量

1. 点击 "查询向量" 标签
2. 输入查询向量（JSON 数组格式）：
   ```json
   [0.1, 0.2, 0.3, 0.4, 0.5]
   ```
3. 设置相似度阈值（0-1）
4. 设置返回数量（Top K）
5. 点击 "执行查询"
6. 查看结果列表

## 🎨 主题切换

点击右上角 "主题" 按钮，选择喜欢的主题：

- **KVectors** (默认) - 深色科技主题
- **Business** - 商务主题
- **Synthwave** - 复古未来
- **Cyberpunk** - 赛博朋克
- **Dark** - 经典深色

## 🧪 测试 API

使用独立的测试工具：

```bash
# 在浏览器中打开
open test-api.html
```

或使用 cURL：

```bash
# 列出集合
curl http://localhost:8080/collections

# 创建集合
curl -X POST http://localhost:8080/collections \
  -H "Content-Type: application/json" \
  -d '{
    "name": "test_collection",
    "index-type": "ANN",
    "compression": "NEVER",
    "similarity-alg": "COSINE",
    "transient": true
  }'

# 添加向量
curl -X PUT http://localhost:8080/collections/test_collection \
  -H "Content-Type: application/json" \
  -d '{
    "vector": [0.1, 0.2, 0.3, 0.4, 0.5],
    "rid": "test_001",
    "metadata": "{\"title\": \"测试\"}"
  }'

# 查询向量
curl -X POST http://localhost:8080/collections/test_collection \
  -H "Content-Type: application/json" \
  -d '{
    "vector": [0.1, 0.2, 0.3, 0.4, 0.5]
  }'
```

## 🔧 常见问题

### 无法连接到服务器

**问题**: 前端显示网络错误

**解决**:
1. 确认 KVectors 服务器正在运行
2. 检查端口是否为 8080
3. 查看浏览器控制台错误信息

### 创建集合失败

**问题**: 点击创建后返回错误

**解决**:
1. 检查集合名称是否已存在
2. 确认参数格式正确
3. 查看服务器日志

### 向量格式错误

**问题**: 添加或查询向量时报错

**解决**:
1. 确保使用 JSON 数组格式：`[0.1, 0.2, 0.3]`
2. 不要使用逗号分隔的字符串
3. 确保所有值都是数字

## 📚 更多文档

- [完整 README](./README.md)
- [API 文档](./API.md)
- [部署指南](./DEPLOYMENT.md)
- [故障排查](./TROUBLESHOOTING.md)
- [项目总结](./SUMMARY.md)

## 🆘 获取帮助

1. 查看 [故障排查指南](./TROUBLESHOOTING.md)
2. 查看 [KVectors OSS Issues](https://github.com/keevol/kvectors-oss/issues)
3. 查看浏览器控制台和服务器日志

---

**祝你使用愉快！** 🎉
