// KVectors Armeria 服务器配置示例
// 展示如何同时提供 Web API 和 Admin UI 静态文件

import com.linecorp.armeria.server.Server
import com.linecorp.armeria.server.file.{FileService, HttpFile}
import com.linecorp.armeria.server.docs.DocService

object KVectorsServer {
  
  def main(args: Array[String]): Unit = {
    val kdb = new KVectors() // 初始化 KVectors 实例
    
    val server = Server.builder()
      .http(8080)
      
      // ==================== Web API 路由 ====================
      // 数据库级别 API
      .annotatedService("/collections", new KVectorDBRoutes(kdb))
      
      // 集合级别 API（注意：Armeria 会自动处理路径参数）
      .annotatedService("/collections", new VectorCollectionRoutes(kdb))
      
      // API 文档服务（可选）
      .serviceUnder("/docs", new DocService())
      
      // ==================== Admin UI 静态文件 ====================
      // 方式 1: 从 classpath 加载（推荐用于生产环境）
      .serviceUnder("/", FileService.builder(classLoader, "webroot")
        .autoIndex(false)  // 禁用目录列表
        .build())
      
      // 方式 2: 从文件系统加载（用于开发调试）
      // .serviceUnder("/", FileService.of(Paths.get("dist")))
      
      // SPA 路由支持：所有未匹配的路由返回 index.html
      .service("glob:/**", (ctx, req) => {
        // 如果请求的是 API 路径，不处理
        if (ctx.path().startsWith("/collections") || ctx.path().startsWith("/docs")) {
          HttpResponse.of(HttpStatus.NOT_FOUND)
        } else {
          // 返回 index.html 以支持 SPA 路由
          HttpFile.of(classLoader, "webroot/index.html").asService().serve(ctx, req)
        }
      })
      
      .build()
    
    server.start().join()
    
    val port = server.activeLocalPort()
    println(s"KVectors Server started at http://localhost:$port")
    println(s"Admin UI: http://localhost:$port/")
    println(s"API Docs: http://localhost:$port/docs")
    
    // 优雅关闭
    Runtime.getRuntime.addShutdownHook(new Thread(() => {
      server.stop().join()
      println("KVectors Server stopped")
    }))
  }
}

// ==================== 构建配置 ====================
// 在 pom.xml 或 build.sbt 中配置资源目录

// Maven (pom.xml):
/*
<build>
  <resources>
    <resource>
      <directory>src/main/resources</directory>
    </resource>
    <resource>
      <directory>../kvectors-admin/dist</directory>
      <targetPath>webroot</targetPath>
    </resource>
  </resources>
</build>
*/

// SBT (build.sbt):
/*
Compile / unmanagedResourceDirectories += baseDirectory.value / "../kvectors-admin/dist"
*/

// ==================== 目录结构 ====================
/*
kvectors-oss/
├── src/main/
│   ├── scala/
│   │   └── com/keevol/kvectors/
│   │       ├── KVectors.scala
│   │       └── api/webapi/
│   │           ├── KVectorDBRoutes.scala
│   │           └── VectorCollectionRoutes.scala
│   └── resources/
│       └── webroot/              # Admin UI 静态文件
│           ├── index.html
│           └── assets/
│               ├── index-[hash].js
│               └── index-[hash].css
└── pom.xml
*/

// ==================== 部署流程 ====================
/*
1. 构建前端：
   cd kvectors-admin
   npm run build

2. 复制到资源目录：
   cp -r dist/* ../kvectors-oss/src/main/resources/webroot/

3. 构建 JAR：
   cd ../kvectors-oss
   mvn clean package

4. 运行：
   java -jar target/kvectors-oss-1.0.0.jar

5. 访问：
   - Admin UI: http://localhost:8080/
   - API: http://localhost:8080/collections
   - Docs: http://localhost:8080/docs
*/
