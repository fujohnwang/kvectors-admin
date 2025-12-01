#!/bin/bash

# KVectors Admin 构建并复制到 KVectors OSS 项目的脚本
# 使用方法: ./build-and-copy.sh [kvectors-oss-path]

set -e

echo "🚀 开始构建 KVectors Admin..."

# 构建前端
npm install
npm run build

echo "✅ 构建完成！"

# 如果提供了 KVectors OSS 项目路径，自动复制
if [ -n "$1" ]; then
  KVECTORS_PATH="$1"
  TARGET_DIR="$KVECTORS_PATH/src/main/resources/webroot"
  
  echo "📦 复制静态文件到: $TARGET_DIR"
  
  # 创建目标目录
  mkdir -p "$TARGET_DIR"
  
  # 清空目标目录
  rm -rf "$TARGET_DIR"/*
  
  # 复制文件
  cp -r dist/* "$TARGET_DIR/"
  
  echo "✅ 复制完成！"
  echo ""
  echo "下一步："
  echo "  cd $KVECTORS_PATH"
  echo "  mvn clean package"
  echo "  java -jar target/kvectors-oss-*.jar"
else
  echo ""
  echo "✅ 构建完成！静态文件位于 dist/ 目录"
  echo ""
  echo "手动复制到 KVectors OSS 项目："
  echo "  cp -r dist/* /path/to/kvectors-oss/src/main/resources/webroot/"
  echo ""
  echo "或者使用脚本自动复制："
  echo "  ./build-and-copy.sh /path/to/kvectors-oss"
fi
