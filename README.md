# 学生后台管理系统

基于 **Supabase** 和 **Node.js** 的简易学生管理系统，实现了用户注册/登录和学生信息的增删功能。

## 📋 功能特性

- ✅ 用户注册和登录（基于 Supabase Auth）
- ✅ 学生信息查询（列表展示）
- ✅ 添加学生记录
- ✅ 删除学生记录
- ✅ 基于 JWT 的身份认证
- ✅ 行级安全策略（RLS）保护数据

## 🛠️ 技术栈

- **后端**: Node.js + Express
- **数据库**: Supabase (PostgreSQL)
- **认证**: Supabase Auth
- **前端**: 原生 HTML + CSS + JavaScript (采用现代化 Dashboard 设计风格)

## 📦 安装步骤

### 1. 克隆或下载项目

### 2. 安装依赖

```powershell
npm install
```

### 3. 配置环境变量

从`.env.example`复制一份成`.env`，然后修改对应的配置
```
SUPABASE_URL=https://dhbqybbmgbqarqruikqy.supabase.co
SUPABASE_ANON_KEY=your_anon_key
PORT=3000
```

### 4. 数据库设置

数据库表和策略已经自动创建：
- `student` 表（包含 id, name, age 字段）
- 行级安全策略（仅认证用户可以操作）

## 🚀 启动服务

```powershell
npm start
```

服务器将在 `http://localhost:3000` 启动

## 📖 使用说明

### 1. 注册账号
- 访问 `http://localhost:3000`
- 点击"注册"标签
- 输入邮箱和密码（密码至少6位）
- 点击注册按钮

### 2. 登录系统
- 输入注册的邮箱和密码
- 点击登录按钮
- 登录成功后自动跳转到管理界面

### 3. 管理学生
- **查看**: 登录后自动显示所有学生列表及统计卡片
- **添加**: 点击右上角的"添加学生"按钮，在弹出的模态框中填写信息
- **删除**: 点击学生记录后面的红色"删除"按钮
- **刷新**: 点击"刷新"按钮更新数据

## 🔌 API 接口

### 认证接口

#### 注册
```
POST /api/auth/signup
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}
```

#### 登录
```
POST /api/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}
```

#### 登出
```
POST /api/auth/logout
```

### 学生管理接口（需要认证）

所有学生管理接口都需要在请求头中携带 JWT token：
```
Authorization: Bearer <access_token>
```

#### 获取所有学生
```
GET /api/students
```

#### 获取单个学生
```
GET /api/students/:id
```

#### 添加学生
```
POST /api/students
Content-Type: application/json

{
  "id": 5,
  "name": "Tom",
  "age": 20
}
```

#### 删除学生
```
DELETE /api/students/:id
```

## 📁 项目结构

```
supabase_test/
├── public/
│   └── index.html          # 前端页面
├── .env                    # 环境变量配置（已配置）
├── .env.example           # 环境变量示例
├── package.json           # 项目依赖
├── server.js              # 服务器主文件
├── student.csv            # 原始学生数据
└── README.md              # 项目说明文档
```

## 🔒 安全说明

- 所有学生数据操作都需要用户登录认证
- 使用 Supabase 的行级安全策略（RLS）保护数据
- JWT token 存储在浏览器 localStorage 中
- 密码由 Supabase Auth 加密存储

## 📝 注意事项

1. 确保 Node.js 版本 >= 14
2. 学号（id）必须唯一，重复会导致添加失败
3. 注册后请检查邮箱确认链接（如果 Supabase 开启了邮箱验证）
4. 生产环境请修改 `.env` 中的密钥信息

## 🐛 常见问题

**Q: 无法连接到 Supabase？**
A: 检查 `.env` 文件中的 SUPABASE_URL 和 SUPABASE_ANON_KEY 是否正确。

**Q: 登录后无法添加/删除学生？**
A: 确保数据库的 RLS 策略已正确配置，允许认证用户进行操作。

**Q: 注册后无法登录？**
A: 检查 Supabase 项目设置中是否开启了邮箱验证，如果开启需要先验证邮箱。

## 📄 许可证

MIT License
