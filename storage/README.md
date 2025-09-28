# 仓库库存管理系统

一个基于本地SQLite数据库的仓库库存管理系统，支持产品的增删改查、图片上传、数据导出等功能。

## 系统架构

- **前端**: 纯HTML/CSS/JavaScript，无需外部依赖
- **后端**: Flask + SQLite，轻量级本地服务
- **数据库**: SQLite本地文件存储
- **图片**: Base64编码存储在前端，支持本地图片预览

## 快速开始

### 方法一：一键启动（推荐）

```bash
# 安装依赖
pip install -r requirements.txt

# 一键启动（自动打开前端页面）
python start_server.py
```

### 方法二：手动启动

```bash
# 1. 安装依赖
pip install -r requirements.txt

# 2. 启动后端服务器
cd backend
python main.py

# 3. 打开前端页面
# 在浏览器中打开: frontend/public/index.html
```

## 功能特性

### 📦 产品管理
- ✅ 添加产品（名称、单价、库存、图片、备注）
- ✅ 编辑产品信息
- ✅ 删除产品
- ✅ 查看产品详情
- ✅ 产品图片上传和预览

### 🔍 搜索筛选
- ✅ 按产品名称搜索
- ✅ 按库存状态筛选（有库存/库存不足/缺货）
- ✅ 实时搜索和重置功能

### 📊 数据统计
- ✅ 总产品数统计
- ✅ 总库存统计
- ✅ 总成本计算
- ✅ 总售价计算

### 📋 数据管理
- ✅ 分页显示（10/20/50条记录）
- ✅ CSV数据导出
- ✅ 本地SQLite数据库存储
- ✅ 自动数据备份

## 技术栈

### 后端
- **Flask**: Web框架
- **SQLite**: 本地数据库
- **Flask-CORS**: 跨域支持

### 前端
- **原生JavaScript**: 无框架依赖
- **CSS Grid/Flexbox**: 响应式布局
- **Fetch API**: HTTP请求
- **FileReader API**: 图片处理

## 数据库结构

```sql
CREATE TABLE products (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  price REAL NOT NULL DEFAULT 0,
  stock INTEGER NOT NULL DEFAULT 0,
  notes TEXT,
  image TEXT,  -- Base64编码的图片数据
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);
```

## API接口

### 产品管理
- `GET /api/products` - 获取产品列表
- `GET /api/products/{id}` - 获取单个产品
- `POST /api/products` - 创建产品
- `PUT /api/products/{id}` - 更新产品
- `DELETE /api/products/{id}` - 删除产品

### 查询参数
- `q`: 搜索关键词
- `status`: 库存状态筛选

## 文件结构

```
storage/
├── backend/
│   ├── api/
│   │   └── product_api.py      # API路由
│   ├── database/
│   │   ├── db_connection.py    # 数据库连接
│   │   └── schema.py          # 数据库结构
│   ├── services/
│   │   └── product_service.py  # 业务逻辑
│   ├── config.py              # 配置文件
│   ├── main.py                # 应用入口
│   └── storage.db             # SQLite数据库文件
├── frontend/
│   └── public/
│       └── index.html         # 前端页面
├── requirements.txt           # Python依赖
├── start_server.py           # 一键启动脚本
└── README.md                 # 说明文档
```

## 使用说明

1. **添加产品**: 点击"➕ 添加产品"按钮，填写产品信息
2. **编辑产品**: 在产品列表中点击"编辑"按钮
3. **查看详情**: 点击"查看"按钮查看完整产品信息
4. **删除产品**: 点击"删除"按钮（需确认）
5. **搜索产品**: 在搜索框输入产品名称
6. **筛选状态**: 使用状态下拉框筛选库存状态
7. **导出数据**: 点击"📊 导出数据"按钮下载CSV文件

## 注意事项

- 数据库文件 `backend/storage.db` 包含所有数据，请定期备份
- 图片以Base64格式存储，大图片可能影响性能
- 系统完全本地运行，无需网络连接
- 支持跨平台运行（Windows/macOS/Linux）

## 故障排除

### 常见问题

1. **端口被占用**: 修改 `backend/main.py` 中的端口号
2. **数据库错误**: 删除 `backend/storage.db` 重新初始化
3. **前端无法连接**: 检查后端服务器是否正常启动
4. **图片无法显示**: 检查图片格式是否支持

### 日志查看

后端服务器会在控制台输出详细日志，包括：
- 数据库操作日志
- API请求日志
- 错误信息

## 开发说明

如需修改或扩展功能：

1. **添加新字段**: 修改 `backend/database/schema.py`
2. **新增API**: 在 `backend/api/product_api.py` 中添加路由
3. **业务逻辑**: 在 `backend/services/product_service.py` 中实现
4. **前端功能**: 修改 `frontend/public/index.html` 中的JavaScript

## 许可证

MIT License - 可自由使用和修改
