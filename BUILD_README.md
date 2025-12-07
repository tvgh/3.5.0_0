# Obsidian Web Extension - 自动打包脚本

## 功能特性

✅ 自动提交功能（默认开启）
✅ 成功消息自动关闭（2秒）
✅ 关闭按钮（立即关闭弹窗）
✅ 可在设置中开关自动提交

## 使用打包脚本

### 快速开始

```bash
# 标准打包（覆盖旧版本）
./build.sh

# 带时间戳的备份打包（保留历史版本）
./build.sh --backup
# 或
./build.sh -b
```

### 脚本功能

- 🔄 自动删除旧的zip文件（标准模式）
- 📦 自动排除不需要的文件（.md, .git, .DS_Store等）
- 📊 显示打包文件大小和位置
- 🎨 彩色输出，易于阅读
- ⏰ 支持带时间戳的备份版本

### 输出位置

打包文件会生成在上级目录：
- 标准版本: `../obsidian-web-3.5.0-autosubmit.zip`
- 备份版本: `../obsidian-web-3.5.0-autosubmit_YYYYMMDD_HHMMSS.zip`

## 安装扩展

### 方法1：开发者模式（推荐）

1. 打开 Chrome 浏览器
2. 访问 `chrome://extensions/`
3. 开启右上角的**开发者模式**
4. 点击**加载已解压的扩展程序**
5. 选择扩展所在文件夹

### 方法2：从zip安装

1. 解压 zip 文件
2. 按照"方法1"的步骤安装

## 开发流程

```bash
# 1. 修改代码
vim js/popup.js

# 2. 打包扩展
./build.sh

# 3. 在Chrome中重新加载扩展
# 访问 chrome://extensions/ 点击扩展的"刷新"按钮
```

## 文件结构

```
obsidianweb /3.5.0_0/
├── build.sh                    # 打包脚本
├── manifest.json               # 扩展配置
├── js/
│   ├── popup.js               # 弹窗逻辑（包含自动提交）
│   ├── options.js             # 设置页面
│   └── background.js          # 后台脚本
├── options.html               # 设置页面HTML
├── popup.html                 # 弹窗HTML
└── styles.css                 # 样式文件
```

## 修改记录

### v3.5.0-autosubmit
- ✨ 新增：自动提交功能（默认开启）
- ✨ 新增：成功消息显示"Close"按钮
- ✨ 新增：成功后2秒自动关闭弹窗
- ⚙️ 改进：可在设置中关闭自动提交
- 🔧 修复：弹窗关闭逻辑优化

## 常见问题

**Q: 如何关闭自动提交？**
A: 点击扩展图标 → 右键 → 选项，找到"Auto Submit"部分，取消勾选"Enable Auto-Submit"。

**Q: 修改代码后需要重新打包吗？**
A: 如果使用"加载已解压的扩展程序"方式安装，只需在 chrome://extensions/ 中点击扩展的"刷新"按钮即可，无需重新打包。重新打包主要用于分发给其他人。

**Q: 如何查看扩展日志？**
A: 在 chrome://extensions/ 中点击扩展的"详细信息" → "检查视图"，可以打开控制台查看日志。
