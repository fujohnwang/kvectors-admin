/**
 * KVectors Web API 客户端
 * 
 * 基于 KVectors OSS 的 Web API 实现
 * 参考: https://github.com/keevol/kvectors-oss/tree/master/src/main/scala/com/keevol/kvectors/api/webapi
 * 
 * 注意：此应用设计为与 API 服务器同源部署，所有 API 请求使用相对路径
 */

/**
 * 通用请求处理函数
 * 使用相对路径，与 API 服务器同源部署
 */
async function request(url, options = {}) {
  const defaultOptions = {
    headers: {
      'Content-Type': 'application/json',
    },
  };

  const config = { ...defaultOptions, ...options };
  
  try {
    // 使用相对路径，自动使用当前域名和端口
    const response = await fetch(url, config);
    
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }
    
    const contentType = response.headers.get('content-type');
    if (contentType && contentType.includes('application/json')) {
      return await response.json();
    }
    
    return await response.text();
  } catch (error) {
    console.error('API request failed:', error);
    throw error;
  }
}

/**
 * 列出所有向量集合
 * GET /collections
 * 
 * @returns {Promise<string[]>} 集合名称数组
 */
export async function listCollections() {
  const response = await request('/collections', {
    method: 'GET',
  });
  
  // 返回格式: { "collections": ["name1", "name2"] }
  return response.collections || [];
}

/**
 * 创建向量集合 (v1 API - 简化配置)
 * POST /collections
 * 
 * @param {Object} config - 集合配置
 * @param {string} config.name - 集合名称
 * @param {string} config.indexType - 索引类型: "NO" | "ANN"
 * @param {string} config.compress - 压缩方式: "NEVER" | "ZSTD" | "LZ4"
 * @param {string} config.similarityAlg - 相似度算法: "COSINE" | "DOT_PRODUCT" | "EUCLIDEAN"
 * @param {boolean} config.transient - 是否为临时集合
 * @returns {Promise<Object>} 响应对象
 */
export async function createCollection(config) {
  const payload = {
    name: config.name,
    'index-type': config.indexType || 'ANN',
    compression: config.compress || 'NEVER',
    'similarity-alg': config.similarityAlg || 'COSINE',
    transient: config.transient || false,
  };
  
  const response = await request('/collections', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
  
  return response;
}

/**
 * 创建向量集合 (v2 API - 完整 JSON 配置)
 * PUT /collections
 * 
 * @param {Object} jsonConfig - 完整的 JSON 配置对象
 * @returns {Promise<Object>} 响应对象
 */
export async function createCollectionV2(jsonConfig) {
  const response = await request('/collections', {
    method: 'PUT',
    body: JSON.stringify(jsonConfig),
  });
  
  return response;
}

/**
 * 添加向量到集合
 * PUT /collections/{name}
 * 
 * @param {string} collection - 集合名称
 * @param {number[]} vector - 向量数组
 * @param {string} rid - 记录ID
 * @param {string|null} metadata - 元数据 (JSON 字符串)
 * @returns {Promise<Object>} 响应对象
 */
export async function addVector(collection, vector, rid, metadata) {
  const payload = {
    vector: vector,
    rid: rid,
  };
  
  // 如果提供了元数据，添加到 payload
  if (metadata) {
    // 如果 metadata 是字符串，尝试解析为对象再转回字符串（验证格式）
    if (typeof metadata === 'string') {
      try {
        const metaObj = JSON.parse(metadata);
        payload.metadata = JSON.stringify(metaObj);
      } catch (e) {
        payload.metadata = metadata;
      }
    } else {
      payload.metadata = JSON.stringify(metadata);
    }
  }
  
  const response = await request(`/collections/${encodeURIComponent(collection)}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  });
  
  return response;
}

/**
 * 查询相似向量
 * POST /collections/{name}
 * 
 * @param {string} collection - 集合名称
 * @param {number[]} vector - 查询向量
 * @param {number} threshold - 相似度阈值 (可选，服务端可能不使用)
 * @param {number} topK - 返回结果数量 (可选，服务端可能不使用)
 * @returns {Promise<Object>} 查询结果
 */
export async function queryVectors(collection, vector, threshold, topK) {
  const payload = {
    vector: vector,
  };
  
  // 注意：根据服务端代码，threshold 和 topK 可能需要在服务端配置
  // 这里保留参数以便未来扩展
  if (threshold !== undefined) {
    payload.threshold = threshold;
  }
  if (topK !== undefined) {
    payload.topK = topK;
  }
  
  const response = await request(`/collections/${encodeURIComponent(collection)}`, {
    method: 'POST',
    body: JSON.stringify(payload),
  });
  
  // 返回格式: { "candidates": [{ "id": 1, "score": 0.95, "meta": "{}" }] }
  // 转换为前端期望的格式
  return {
    results: (response.candidates || []).map(candidate => ({
      id: candidate.id,
      score: candidate.score,
      meta: candidate.meta || '{}',
    })),
  };
}

/**
 * 健康检查（如果服务端有实现）
 */
export async function healthCheck() {
  try {
    await request('/health', { method: 'GET' });
    return true;
  } catch (error) {
    return false;
  }
}
