# 个人博客网站

一个基于 Next.js、Supabase 和 Vercel 的全栈个人博客网站，包含简历展示和博客管理功能。

## 功能特性

- ✅ **简历展示页** - 展示个人详细信息（教育、项目、技能等）
- ✅ **博客系统** - 支持发布、编辑、删除博客文章
- ✅ **身份验证** - 基于 Supabase 的安全登录系统
- ✅ **响应式设计** - 适配桌面和移动设备
- ✅ **Markdown 支持** - 文章内容支持 Markdown 格式
- ✅ **暗色模式** - 自动适配系统主题

## 技术栈

- **前端框架**: Next.js 14 (App Router)
- **样式**: Tailwind CSS
- **后端服务**: Supabase (数据库 + 身份验证)
- **部署平台**: Vercel
- **类型安全**: TypeScript

## 项目结构

```
personal-blog/
├── app/                    # Next.js App Router 页面
│   ├── admin/             # 管理后台
│   │   ├── login/         # 登录页面
│   │   └── posts/         # 文章管理
│   ├── blog/              # 博客页面
│   ├── resume/            # 简历页面
│   └── components/        # 公共组件
├── lib/                   # 工具函数
│   └── supabase/          # Supabase 客户端配置
├── database/              # 数据库脚本
│   └── schema.sql         # 数据库表结构
└── public/                # 静态资源
```

## 快速开始

### 1. 克隆项目

```bash
git clone <your-repo-url>
cd personal-blog
```

### 2. 安装依赖

```bash
npm install
```

### 3. 配置 Supabase

#### 3.1 创建 Supabase 项目

1. 访问 [Supabase](https://supabase.com) 并创建账户
2. 创建新项目
3. 等待项目初始化完成

#### 3.2 设置数据库

1. 在 Supabase 控制台，进入 **SQL Editor**
2. 复制 `database/schema.sql` 文件中的内容
3. 在 SQL Editor 中执行该 SQL 脚本，创建所有表和策略

#### 3.3 获取 API 密钥

1. 在 Supabase 控制台，进入 **Settings** > **API**
2. 复制以下信息：
   - Project URL
   - `anon` `public` key

### 4. 配置环境变量

创建 `.env.local` 文件：

```bash
cp .env.example .env.local
```

编辑 `.env.local`，填入你的 Supabase 信息：

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 5. 创建管理员账户

1. 在 Supabase 控制台，进入 **Authentication** > **Users**
2. 点击 **Add user** > **Create new user**
3. 设置邮箱和密码（记住这些信息，用于登录管理后台）

### 6. 运行开发服务器

```bash
npm run dev
```

打开 [http://localhost:3000](http://localhost:3000) 查看网站。

### 7. 初始化简历数据（可选）

你可以通过 Supabase 控制台的 **Table Editor** 手动添加简历数据，或者使用 SQL：

```sql
-- 首先获取你的用户ID（从 Authentication > Users）
-- 然后插入简历信息
INSERT INTO profiles (user_id, name, title, bio, email, location)
VALUES (
  'your-user-id-here',
  '你的姓名',
  '你的职位',
  '个人简介',
  'your@email.com',
  '你的位置'
);

-- 插入教育经历
INSERT INTO educations (profile_id, school, degree, major, start_date, end_date)
VALUES (
  (SELECT id FROM profiles WHERE user_id = 'your-user-id-here'),
  '学校名称',
  '学位',
  '专业',
  '2020-09-01',
  '2024-06-30'
);

-- 类似地，可以插入工作经验、项目、技能等
```

## 部署到 Vercel

### 1. 准备代码仓库

将代码推送到 GitHub、GitLab 或 Bitbucket。

### 2. 在 Vercel 部署

1. 访问 [Vercel](https://vercel.com) 并登录
2. 点击 **Add New Project**
3. 导入你的代码仓库
4. 配置环境变量：
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
5. 点击 **Deploy**

### 3. 配置 Supabase 重定向 URL

1. 在 Supabase 控制台，进入 **Authentication** > **URL Configuration**
2. 在 **Redirect URLs** 中添加你的 Vercel 域名：
   - `https://your-domain.vercel.app/**`
   - `https://your-custom-domain.com/**`（如果使用自定义域名）

## 使用指南

### 发布博客文章

1. 访问 `/admin/login` 使用管理员账户登录
2. 进入管理后台，点击 **新建文章**
3. 填写文章信息：
   - **标题**: 文章标题
   - **URL Slug**: URL 友好格式（自动生成）
   - **摘要**: 文章摘要（可选）
   - **封面图片URL**: 封面图片链接（可选）
   - **内容**: 使用 Markdown 格式编写
   - **立即发布**: 勾选后文章将立即发布
4. 点击 **创建文章** 保存

### 编辑文章

1. 在管理后台的文章列表中，点击 **编辑**
2. 修改文章内容
3. 点击 **更新文章** 保存更改

### 删除文章

1. 在管理后台的文章列表中，点击 **删除**
2. 确认删除操作

### 管理简历信息

简历信息需要在 Supabase 控制台的 **Table Editor** 中管理，或者通过 SQL 直接操作数据库。

## 数据库表结构

### profiles - 简历信息
- `id`: UUID (主键)
- `user_id`: UUID (关联用户)
- `name`: 姓名
- `title`: 职位
- `bio`: 个人简介
- `email`, `phone`, `location`, `website`: 联系方式
- `avatar_url`: 头像URL

### educations - 教育经历
- `id`: UUID (主键)
- `profile_id`: UUID (关联简历)
- `school`: 学校名称
- `degree`: 学位
- `major`: 专业
- `start_date`, `end_date`: 起止日期
- `description`: 描述

### experiences - 工作经验
- `id`: UUID (主键)
- `profile_id`: UUID (关联简历)
- `company`: 公司名称
- `position`: 职位
- `start_date`, `end_date`: 起止日期
- `description`: 工作描述

### projects - 项目经历
- `id`: UUID (主键)
- `profile_id`: UUID (关联简历)
- `name`: 项目名称
- `description`: 项目描述
- `technologies`: 技术栈（数组）
- `link`, `github_url`: 项目链接
- `image_url`: 项目图片

### skills - 技能
- `id`: UUID (主键)
- `profile_id`: UUID (关联简历)
- `name`: 技能名称
- `category`: 技能分类
- `proficiency`: 熟练度 (0-100)

### posts - 博客文章
- `id`: UUID (主键)
- `author_id`: UUID (关联作者)
- `title`: 文章标题
- `slug`: URL 友好标识
- `content`: 文章内容（Markdown）
- `excerpt`: 摘要
- `cover_image`: 封面图片
- `published`: 是否发布
- `published_at`: 发布时间

## 安全说明

- 所有数据库表都启用了 Row Level Security (RLS)
- 只有已发布的文章对公众可见
- 只有文章作者可以管理自己的文章
- 简历信息对所有人可见（可根据需要调整策略）

## 扩展功能建议

项目已预留良好的代码结构，方便未来扩展：

- **留言系统**: 添加 `comments` 表和相关页面
- **标签系统**: 添加 `tags` 表和文章标签关联
- **搜索功能**: 使用 Supabase 全文搜索或集成 Algolia
- **RSS 订阅**: 添加 RSS feed 生成
- **SEO 优化**: 添加 meta 标签和 sitemap
- **图片上传**: 集成 Supabase Storage 或 Cloudinary

## 常见问题

### Q: 如何修改网站标题和描述？

编辑 `app/layout.tsx` 中的 `metadata` 对象。

### Q: 如何自定义样式？

修改 `tailwind.config.js` 和 `app/globals.css`。

### Q: 如何添加更多页面？

在 `app` 目录下创建新的文件夹和 `page.tsx` 文件。

### Q: 部署后无法登录？

检查 Supabase 的 Redirect URLs 配置，确保包含你的 Vercel 域名。

## 许可证

MIT License

## 贡献

欢迎提交 Issue 和 Pull Request！

