# Vercel 部署步骤

## 快速部署指南

### 前置条件
- ✅ Supabase 项目已创建
- ✅ 环境变量已配置（本地）
- ✅ 代码已准备好

### 步骤 1: 初始化 Git 仓库（如果还没有）

```bash
cd /Users/litingyi/Desktop/personal-blog
git init
git add .
git commit -m "Initial commit"
```

### 步骤 2: 推送到 GitHub/GitLab/Bitbucket

#### 选项 A: 使用 GitHub

1. **在 GitHub 上创建新仓库**
   - 访问 https://github.com/new
   - 仓库名称：`personal-blog`（或其他名称）
   - 设置为 Public 或 Private
   - **不要**勾选 "Initialize this repository with a README"
   - 点击 "Create repository"

2. **推送代码到 GitHub**
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/personal-blog.git
   git branch -M main
   git push -u origin main
   ```
   （将 `YOUR_USERNAME` 替换为您的 GitHub 用户名）

#### 选项 B: 使用 GitLab

1. 在 GitLab 上创建新项目
2. 按照 GitLab 提供的命令推送代码

#### 选项 C: 使用 Bitbucket

1. 在 Bitbucket 上创建新仓库
2. 按照 Bitbucket 提供的命令推送代码

### 步骤 3: 在 Vercel 部署

1. **访问 Vercel**
   - 打开 https://vercel.com
   - 使用 GitHub/GitLab/Bitbucket 账号登录

2. **导入项目**
   - 点击 "Add New Project" 或 "Import Project"
   - 选择您刚创建的 Git 仓库
   - 点击 "Import"

3. **配置项目**
   - Framework Preset: `Next.js`（会自动检测）
   - Root Directory: `./`（默认）
   - Build Command: `npm run build`（默认）
   - Output Directory: `.next`（默认）
   - Install Command: `npm install`（默认）

4. **配置环境变量**
   在 "Environment Variables" 部分，添加以下变量：
   
   | 变量名 | 值 |
   |--------|-----|
   | `NEXT_PUBLIC_SUPABASE_URL` | `https://ecgkeabqncwifiwqemjv.supabase.co` |
   | `NEXT_PUBLIC_SUPABASE_ANON_KEY` | `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVjZ2tlYWJxbmN3aWZpd3FlbWp2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjI0OTU3MDMsImV4cCI6MjA3ODA3MTcwM30.5ZH-SYev5_CdurRfiaK7fuXn_Xh02MWxT1e_kPxRvGI` |
   
   ⚠️ **重要**: 
   - 将这两个变量都设置为适用于 **Production、Preview、Development** 所有环境
   - 点击 "Add" 添加每个变量

5. **部署**
   - 点击 "Deploy" 按钮
   - 等待构建完成（通常 1-3 分钟）
   - 部署成功后，您会看到部署 URL（例如：`https://personal-blog-xxx.vercel.app`）

### 步骤 4: 配置 Supabase 重定向 URL

1. **登录 Supabase Dashboard**
   - 访问 https://app.supabase.com
   - 选择您的项目

2. **配置重定向 URL**
   - 进入 **Authentication** > **URL Configuration**
   - 在 **Redirect URLs** 中添加：
     ```
     http://localhost:3000/**
     https://*.vercel.app/**
     https://your-project-name.vercel.app/**
     ```
   - （将 `your-project-name` 替换为您的实际 Vercel 项目名称）
   - 点击 **Save**

### 步骤 5: 验证部署

1. **访问部署的网站**
   - 打开您的 Vercel 部署 URL
   - 确认网站正常加载

2. **测试登录功能**
   - 访问 `https://your-project.vercel.app/admin/login`
   - 使用您的管理员账号登录
   - 确认可以正常访问管理后台

3. **测试功能**
   - 创建一篇测试文章
   - 确认文章可以正常显示

### 步骤 6: 自定义域名（可选）

如果您有自定义域名：

1. **在 Vercel 添加域名**
   - 进入项目 Settings > Domains
   - 输入您的域名（例如：`blog.yourdomain.com`）
   - 按照提示配置 DNS 记录

2. **更新 Supabase 重定向 URL**
   - 在 Supabase Dashboard，添加新域名：
     ```
     https://blog.yourdomain.com/**
     ```

## 故障排查

### 构建失败
- 检查构建日志中的错误信息
- 确认环境变量已正确配置
- 在本地运行 `npm run build` 测试构建

### 无法登录
- 确认 Supabase 重定向 URL 已配置
- 检查 Vercel 环境变量是否正确
- 查看浏览器控制台的错误信息

### 数据库连接失败
- 验证环境变量值是否正确
- 检查 Supabase 项目状态

## 持续部署

部署成功后，Vercel 会自动：
- ✅ 监听 Git 仓库的推送
- ✅ 为每个提交自动部署
- ✅ 为每个 Pull Request 创建预览部署

## 下一步

- 📖 查看 [DEPLOYMENT.md](./DEPLOYMENT.md) 了解更详细的部署信息
- 🎨 自定义网站样式和内容
- 🚀 添加更多功能

