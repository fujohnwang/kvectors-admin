# KVectors Web API 文档

本文档描述了 KVectors Admin 使用的 Web API 接口。

## 基础信息

- **基础 URL**: `http://localhost:8080` (可配置)
- **Content-Type**: `application/json`
- **响应格式**: JSON

## API 端点

### 1. 列出所有集合

列出数据库中的所有向量集合。

**请求**
```http
GET /collections
```

**响应**
```json
{
  "collections": ["collection1", "collection2", "collection3"]
}
```

**状态码**
- `200 OK` - 成功

---

### 2. 创建集合 (v1 - 简化配置)

使用简化的配置创建向量集合。

**请求**
```http
POST /collections
Content-Type: application/json

{
  "name": "my_collection",
  "index-type": "ANN",
  "compression": "ZSTD",
  "similarity-alg": "COSINE",
  "transient": false
}
```

**参数说明**
- `name` (必填): 集合名称
- `index-type` (可选): 索引类型
  - `NO` - 无索引
  - `ANN` - 近似最近邻索引 (默认)
- `compression` (可选): 压缩策略
  - `NEVER` - 不压缩 (默认)
  - `ZSTD` - ZSTD 压缩
  - `LZ4` - LZ4 压缩
- `similarity-alg` (可选): 相似度算法
  - `COSINE` - 余弦相似度 (默认)
  - `DOT_PRODUCT` - 点积
  - `EUCLIDEAN` - 欧氏距离
- `transient` (可选): 是否为临时集合 (默认 false)

**响应**
```json
{
  "message": "ok"
}
```

**状态码**
- `200 OK` - 成功
- `500 Internal Server Error` - 创建失败

---

### 3. 创建集合 (v2 - 完整配置)

使用完整的 JSON 配置创建向量集合，支持更多自定义选项。

**请求**
```http
PUT /collections
Content-Type: application/json

{
  "name": "advanced_collection",
  "type": "custom",
  "config": {
    // 自定义配置
  }
}
```

**响应**
```json
{
  "message": "ok"
}
```

**状态码**
- `200 OK` - 成功
- `500 Internal Server Error` - 创建失败

---

### 4. 添加向量

向指定集合添加向量数据。

**请求**
```http
PUT /collections/{name}
Content-Type: application/json

{
  "vector": [0.1, 0.2, 0.3, 0.4, 0.5],
  "rid": "record_001",
  "metadata": "{\"title\": \"示例文档\", \"category\": \"技术\"}"
}
```

**参数说明**
- `vector` (必填): 向量数组
- `rid` (必填): 记录唯一标识符
- `metadata` (可选): 元数据 JSON 字符串

**响应**
```json
{
  "message": "added!"
}
```

**状态码**
- `200 OK` - 成功
- `400 Bad Request` - 请求参数错误或集合不存在

---

### 5. 查询相似向量

在指定集合中查询与给定向量最相似的向量。

**请求**
```http
POST /collections/{name}
Content-Type: application/json

{
  "vector": [0.1, 0.2, 0.3, 0.4, 0.5]
}
```

**参数说明**
- `vector` (必填): 查询向量数组

**响应**
```json
{
  "candidates": [
    {
      "id": 1,
      "score": 0.9876,
      "meta": "{\"title\": \"相关文档\", \"category\": \"技术\"}"
    },
    {
      "id": 2,
      "score": 0.9543,
      "meta": "{\"title\": \"另一个文档\", \"category\": \"技术\"}"
    }
  ]
}
```

**响应字段**
- `candidates`: 候选结果数组
  - `id`: 向量内部 ID
  - `score`: 相似度分数 (0-1，越高越相似)
  - `meta`: 元数据 JSON 字符串

**状态码**
- `200 OK` - 成功
- `400 Bad Request` - 请求参数错误或集合不存在

---

## 错误处理

所有 API 在发生错误时会返回相应的 HTTP 状态码：

- `400 Bad Request` - 请求参数错误
- `404 Not Found` - 资源不存在
- `500 Internal Server Error` - 服务器内部错误

错误响应可能包含错误信息，但格式取决于服务端实现。

---

## 示例代码

### JavaScript/Fetch

```javascript
// 列出集合
const collections = await fetch('http://localhost:8080/collections')
  .then(res => res.json());

// 创建集合
await fetch('http://localhost:8080/collections', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    name: 'my_collection',
    'index-type': 'ANN',
    compression: 'ZSTD',
    'similarity-alg': 'COSINE',
    transient: false
  })
});

// 添加向量
await fetch('http://localhost:8080/collections/my_collection', {
  method: 'PUT',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    vector: [0.1, 0.2, 0.3, 0.4, 0.5],
    rid: 'record_001',
    metadata: '{"title": "示例"}'
  })
});

// 查询向量
const results = await fetch('http://localhost:8080/collections/my_collection', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    vector: [0.1, 0.2, 0.3, 0.4, 0.5]
  })
}).then(res => res.json());
```

### cURL

```bash
# 列出集合
curl http://localhost:8080/collections

# 创建集合
curl -X POST http://localhost:8080/collections \
  -H "Content-Type: application/json" \
  -d '{
    "name": "my_collection",
    "index-type": "ANN",
    "compression": "ZSTD",
    "similarity-alg": "COSINE",
    "transient": false
  }'

# 添加向量
curl -X PUT http://localhost:8080/collections/my_collection \
  -H "Content-Type: application/json" \
  -d '{
    "vector": [0.1, 0.2, 0.3, 0.4, 0.5],
    "rid": "record_001",
    "metadata": "{\"title\": \"示例\"}"
  }'

# 查询向量
curl -X POST http://localhost:8080/collections/my_collection \
  -H "Content-Type: application/json" \
  -d '{
    "vector": [0.1, 0.2, 0.3, 0.4, 0.5]
  }'
```

---

## 参考

- [KVectors OSS GitHub](https://github.com/keevol/kvectors-oss)
- [Web API 源码](https://github.com/keevol/kvectors-oss/tree/master/src/main/scala/com/keevol/kvectors/api/webapi)
