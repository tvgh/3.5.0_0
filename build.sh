#!/bin/bash

# Chrome Extension Build Script with Backup
# 自动打包Chrome扩展，支持备份和增量版本

set -e

# 颜色定义
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m'

echo -e "${BLUE}========================================${NC}"
echo -e "${BLUE}  Obsidian Web Extension Builder${NC}"
echo -e "${BLUE}========================================${NC}"
echo ""

# 获取脚本所在目录
SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
cd "$SCRIPT_DIR"

# 基本设置
BASE_NAME="obsidian-web-3.5.0-autosubmit"
TIMESTAMP=$(date +"%Y%m%d_%H%M%S")

# 判断是否需要备份版本（带时间戳）
if [ "$1" == "--backup" ] || [ "$1" == "-b" ]; then
    OUTPUT_FILE="${BASE_NAME}_${TIMESTAMP}.zip"
    echo -e "${YELLOW}创建备份版本（带时间戳）${NC}"
else
    OUTPUT_FILE="${BASE_NAME}.zip"
    echo -e "${BLUE}创建标准版本${NC}"
fi

OUTPUT_PATH="../${OUTPUT_FILE}"

# 删除旧的同名文件
if [ -f "$OUTPUT_PATH" ]; then
    echo -e "${YELLOW}删除旧文件: ${OUTPUT_FILE}${NC}"
    rm "$OUTPUT_PATH"
fi

echo -e "${BLUE}打包中...${NC}"
echo ""

# 排除文件列表
EXCLUDE_FILES=(
    "*.md"
    ".*"
    "*.sh"
    "__MACOSX/*"
    "*.DS_Store"
    "node_modules/*"
    "*.git/*"
    "build/*"
    "*.log"
)

# 构建排除参数
EXCLUDE_ARGS=""
for pattern in "${EXCLUDE_FILES[@]}"; do
    EXCLUDE_ARGS="$EXCLUDE_ARGS -x $pattern"
done

# 执行打包
zip -r "$OUTPUT_PATH" . $EXCLUDE_ARGS > /dev/null 2>&1

# 显示结果
echo ""
echo -e "${GREEN}========================================${NC}"
echo -e "${GREEN}  ✅ 打包成功！${NC}"
echo -e "${GREEN}========================================${NC}"
echo ""
echo -e "📦 文件名称: ${BLUE}${OUTPUT_FILE}${NC}"
echo -e "📍 文件位置: ${BLUE}${OUTPUT_PATH}${NC}"
echo -e "📊 文件大小: ${BLUE}$(du -h "$OUTPUT_PATH" | cut -f1)${NC}"
echo -e "🕒 打包时间: ${BLUE}$(date '+%Y-%m-%d %H:%M:%S')${NC}"
echo ""
echo -e "${GREEN}使用说明：${NC}"
echo -e "• 标准打包: ${YELLOW}./build.sh${NC}"
echo -e "• 备份打包: ${YELLOW}./build.sh --backup${NC} 或 ${YELLOW}./build.sh -b${NC}"
echo ""
echo -e "${GREEN}安装步骤：${NC}"
echo -e "1. 打开 Chrome: ${BLUE}chrome://extensions/${NC}"
echo -e "2. 开启 ${YELLOW}开发者模式${NC}"
echo -e "3. 点击 ${YELLOW}加载已解压的扩展程序${NC}"
echo -e "4. 选择此文件夹"
echo ""
