# 快速开始指南

本指南将帮助你在 10 分钟内快速启动个人博客网站。

## 第一步：创建 Supabase 项目（5分钟）

1. **注册/登录 Supabase**
   - 访问 https://supabase.com
   - 创建账户或登录

2. **创建新项目**
   - 点击 "New Project"
   - 填写项目名称（例如：my-blog）
   - 设置数据库密码（记住这个密码！）
   - 选择区域（建议选择离你最近的）
   - 点击 "Create new project"
   - 等待项目初始化（约 2 分钟）

3. **执行数据库脚本**
   - 项目创建完成后，点击左侧菜单的 "SQL Editor"
   - 点击 "New query"
   - 打开项目中的 `database/schema.sql` 文件
   - 复制全部内容到 SQL Editor
   - 点击 "Run" 执行脚本
   - 确认所有表创建成功

4. **获取 API 密钥**
   - 点击左侧菜单 "Settings" > "API"
   - 复制以下信息（稍后需要）：
     - **Project URL** (例如: `https://xxxxx.supabase.co`)
     - **anon public** key (在 "Project API keys" 部分)

5. **创建管理员账户**
   - 点击左侧菜单 "Authentication" > "Users"
   - 点击 "Add user" > "Create new user"
   - 输入邮箱和密码（记住这些信息！）
   - 点击 "Create user"

## 第二步：本地运行项目（3分钟）

1. **安装依赖**
   ```bash
   cd personal-blog
   npm install
   ```

2. **配置环境变量**
   - 在项目根目录创建 `.env.local` 文件
   - 添加以下内容（替换为你的实际值）：
     ```env
     NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
     NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
     ```

3. **启动开发服务器**
   ```bash
   npm run dev
   ```

4. **访问网站**
   - 打开浏览器访问 http://localhost:3000
   - 点击 "登录" 进入管理后台
   - 使用刚才创建的管理员账户登录

## 第三步：发布第一篇文章（2分钟）

1. **登录管理后台**
   - 访问 http://localhost:3000/admin/login
   - 使用管理员账户登录

2. **创建文章**
   - 点击 "新建文章"
   - 填写文章信息：
     - 标题：我的第一篇文章
     - URL Slug：my-first-post（自动生成）
     - 内容：使用 Markdown 格式编写
     - 勾选 "立即发布"
   - 点击 "创建文章"

3. **查看文章**
   - 返回首页，你应该能看到新发布的文章
   - 点击文章标题查看详情

## 第四步：添加简历信息（可选）

你可以通过 Supabase 控制台添加简历信息：

1. **打开 Table Editor**
   - 在 Supabase Dashboard，点击 "Table Editor"
   - 选择 "profiles" 表

2. **添加简历信息**
   - 点击 "Insert row"
   - 填写基本信息（name, title, bio 等）
   - 注意：`user_id` 需要填写你在 Authentication > Users 中看到的用户 ID
   - 点击 "Save"

3. **添加教育、工作、项目、技能信息**
   - 类似地，在对应的表中添加数据
   - 记得填写正确的 `profile_id`（从 profiles 表中获取）

## 常见问题

### Q: 登录时提示错误？
- 检查 `.env.local` 文件中的 Supabase URL 和 Key 是否正确
- 确认 Supabase 项目状态为 "Active"

### Q: 看不到文章？
- 确认文章已勾选 "立即发布"
- 检查 Supabase 中 posts 表的 `published` 字段是否为 `true`

### Q: 简历页面显示空白？
- 确认已在 Supabase 中添加了 profiles 数据
- 检查 `user_id` 是否正确关联到你的用户

## 下一步

- 📖 阅读 [README.md](./README.md) 了解完整功能
- 🚀 查看 [DEPLOYMENT.md](./DEPLOYMENT.md) 学习如何部署到 Vercel
- 🎨 自定义网站样式和内容

祝你使用愉快！🎉

