# 部署指南

本应用设计为与 KVectors API 服务器同源部署，构建后的静态文件可以通过以下方式提供服务。

## 构建

```bash
npm install
npm run build
```

构建完成后，所有静态文件将输出到 `dist/` 目录。

## 部署方式

### 方式 1: 打包到 Java JAR（推荐）

将构建后的静态文件打包到 KVectors 的 JAR 包中。

#### 步骤：

1. **构建前端**
   ```bash
   npm run build
   ```

2. **复制到 Java 项目资源目录**
   ```bash
   # 假设 KVectors 项目在 ../kvectors-oss
   cp -r dist/* ../kvectors-oss/src/main/resources/webroot/
   ```

3. **配置 Armeria 静态资源服务**
   
   在 KVectors 的 Armeria 服务器配置中添加静态文件服务：

   ```scala
   import com.linecorp.armeria.server.file.FileService
   
   serverBuilder
     // API 路由
     .annotatedService("/collections", new KVectorDBRoutes(kdb))
     .annotatedService("/collections", new VectorCollectionRoutes(kdb))
     
     // 静态文件服务（Admin UI）
     .serviceUnder("/", FileService.builder(classLoader, "webroot")
       .autoIndex(false)
       .build())
   ```

4. **构建 JAR**
   ```bash
   cd ../kvectors-oss
   mvn clean package
   ```

5. **运行**
   ```bash
   java -jar target/kvectors-oss-*.jar
   ```

访问 `http://localhost:8080/` 即可看到 Admin UI。

---

### 方式 2: Nginx 反向代理

使用 Nginx 同时提供静态文件和反向代理 API 请求。

#### Nginx 配置示例：

```nginx
server {
    listen 80;
    server_name kvectors.example.com;
    
    # 静态文件根目录
    root /path/to/kvectors-admin/dist;
    index index.html;
    
    # API 请求代理到 KVectors 服务器
    location /collections {
        proxy_pass http://localhost:8080;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
    
    # SPA 路由支持
    location / {
        try_files $uri $uri/ /index.html;
    }
    
    # 静态资源缓存
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
```

#### 部署步骤：

1. **构建前端**
   ```bash
   npm run build
   ```

2. **复制到 Nginx 目录**
   ```bash
   sudo cp -r dist/* /var/www/kvectors-admin/
   ```

3. **重启 Nginx**
   ```bash
   sudo nginx -t
   sudo systemctl reload nginx
   ```

---

### 方式 3: 独立 HTTP 服务器（开发/测试）

使用简单的 HTTP 服务器提供静态文件。

#### 使用 Python：

```bash
cd dist
python3 -m http.server 8000
```

然后配置反向代理或修改 API 地址。

#### 使用 Node.js serve：

```bash
npm install -g serve
serve -s dist -p 8000
```

---

## 目录结构

构建后的 `dist/` 目录结构：

```
dist/
├── index.html              # 主 HTML 文件
├── assets/
│   ├── index-[hash].js    # 打包后的 JavaScript
│   ├── index-[hash].css   # 打包后的 CSS
│   └── ...                # 其他资源文件
└── ...
```

---

## 路径配置

### 相对路径

应用使用相对路径访问 API，确保与 API 服务器同源部署：

- ✅ `/collections` - 列出集合
- ✅ `/collections/{name}` - 集合操作

### 部署到子路径

如果需要部署到子路径（如 `/admin/`），修改 `vite.config.js`：

```javascript
export default defineConfig({
  base: '/admin/',  // 修改为你的子路径
  // ...
})
```

然后重新构建：

```bash
npm run build
```

---

## 验证部署

1. **访问首页**
   ```
   http://localhost:8080/
   ```

2. **检查 API 连接**
   - 登录后应该能看到集合列表
   - 尝试创建集合、添加向量等操作

3. **检查浏览器控制台**
   - 打开开发者工具 (F12)
   - 查看 Network 标签，确认 API 请求正常
   - 查看 Console 标签，确认没有错误

---

## 常见问题

### 1. 404 错误

**问题**: 刷新页面或直接访问路由时出现 404

**解决**: 配置服务器将所有请求重定向到 `index.html`

- **Nginx**: 使用 `try_files $uri $uri/ /index.html;`
- **Armeria**: 配置 fallback 到 `index.html`

### 2. API 请求失败

**问题**: API 请求返回 404 或 CORS 错误

**解决**: 
- 确认 API 服务器正在运行
- 确认静态文件和 API 在同一域名和端口
- 检查 API 路由配置

### 3. 静态资源加载失败

**问题**: CSS/JS 文件 404

**解决**:
- 检查 `vite.config.js` 中的 `base` 配置
- 确认文件路径正确
- 检查服务器静态文件配置

---

## 生产环境优化

### 1. 启用 Gzip 压缩

**Nginx**:
```nginx
gzip on;
gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript;
```

### 2. 设置缓存策略

```nginx
# HTML 不缓存
location = /index.html {
    add_header Cache-Control "no-cache, no-store, must-revalidate";
}

# 静态资源长期缓存
location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
    expires 1y;
    add_header Cache-Control "public, immutable";
}
```

### 3. 启用 HTTP/2

```nginx
listen 443 ssl http2;
```

### 4. 安全头

```nginx
add_header X-Frame-Options "SAMEORIGIN" always;
add_header X-Content-Type-Options "nosniff" always;
add_header X-XSS-Protection "1; mode=block" always;
```

---

## 更新部署

1. **拉取最新代码**
   ```bash
   git pull
   ```

2. **重新构建**
   ```bash
   npm install
   npm run build
   ```

3. **部署新版本**
   - JAR 方式: 重新打包并重启服务
   - Nginx 方式: 复制文件并清除浏览器缓存

---

## 监控和日志

### 访问日志

**Nginx**:
```nginx
access_log /var/log/nginx/kvectors-admin.access.log;
error_log /var/log/nginx/kvectors-admin.error.log;
```

### 应用监控

- 使用浏览器开发者工具监控前端性能
- 监控 API 响应时间
- 设置错误追踪（如 Sentry）

---

## 参考

- [Vite 构建生产版本](https://vitejs.dev/guide/build.html)
- [Armeria 静态文件服务](https://armeria.dev/docs/server-http-file)
- [Nginx 配置](https://nginx.org/en/docs/)
