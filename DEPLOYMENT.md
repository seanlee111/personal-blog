# 部署指南

本文档详细说明如何将个人博客网站部署到 Vercel。

## 前置要求

- ✅ Supabase 项目已创建并配置完成
- ✅ 数据库表已创建（执行了 `database/schema.sql`）
- ✅ 管理员账户已创建
- ✅ 代码已推送到 Git 仓库（GitHub/GitLab/Bitbucket）

## 步骤 1: 准备 Supabase

### 1.1 获取 API 密钥

1. 登录 [Supabase Dashboard](https://app.supabase.com)
2. 选择你的项目
3. 进入 **Settings** > **API**
4. 复制以下信息：
   - **Project URL** (例如: `https://xxxxx.supabase.co`)
   - **anon public** key

### 1.2 配置重定向 URL

1. 在 Supabase Dashboard，进入 **Authentication** > **URL Configuration**
2. 在 **Redirect URLs** 中添加：
   ```
   http://localhost:3000/**
   https://*.vercel.app/**
   ```
   （稍后部署后，还需要添加你的实际域名）

## 步骤 2: 在 Vercel 部署

### 2.1 导入项目

1. 访问 [Vercel Dashboard](https://vercel.com/dashboard)
2. 点击 **Add New Project**
3. 选择你的 Git 提供商（GitHub/GitLab/Bitbucket）
4. 选择你的代码仓库
5. 点击 **Import**

### 2.2 配置项目

1. **Framework Preset**: 选择 `Next.js`（应该自动检测）
2. **Root Directory**: 保持默认（如果项目在根目录）
3. **Build Command**: `npm run build`（默认）
4. **Output Directory**: `.next`（默认）
5. **Install Command**: `npm install`（默认）

### 2.3 配置环境变量

在 **Environment Variables** 部分，添加以下变量：

| 变量名 | 值 |
|--------|-----|
| `NEXT_PUBLIC_SUPABASE_URL` | 你的 Supabase Project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | 你的 Supabase anon key |

⚠️ **重要**: 确保这些变量都标记为可用于所有环境（Production、Preview、Development）。

### 2.4 部署

1. 点击 **Deploy** 按钮
2. 等待构建完成（通常需要 1-3 分钟）
3. 部署成功后，你会看到一个部署 URL（例如: `https://your-project.vercel.app`）

## 步骤 3: 更新 Supabase 配置

### 3.1 添加生产环境重定向 URL

1. 回到 Supabase Dashboard
2. 进入 **Authentication** > **URL Configuration**
3. 在 **Redirect URLs** 中添加你的 Vercel 域名：
   ```
   https://your-project.vercel.app/**
   https://your-custom-domain.com/**  (如果使用自定义域名)
   ```
4. 点击 **Save**

### 3.2 验证部署

1. 访问你的 Vercel 部署 URL
2. 尝试访问 `/admin/login` 并登录
3. 确认可以正常访问管理后台

## 步骤 4: 自定义域名（可选）

### 4.1 在 Vercel 添加域名

1. 在 Vercel Dashboard，进入你的项目
2. 点击 **Settings** > **Domains**
3. 输入你的域名（例如: `blog.yourdomain.com`）
4. 按照提示配置 DNS 记录

### 4.2 更新 Supabase 重定向 URL

1. 在 Supabase Dashboard，添加新域名到重定向 URL：
   ```
   https://blog.yourdomain.com/**
   ```

## 步骤 5: 环境变量管理

### 生产环境变量

确保生产环境变量已正确设置：
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`

### 预览环境

Vercel 会自动为每个 Pull Request 创建预览部署。确保这些环境变量也适用于 Preview 环境。

## 持续部署

Vercel 会自动：
- ✅ 监听 Git 仓库的推送
- ✅ 为每个提交创建新的部署
- ✅ 为每个 Pull Request 创建预览部署

## 监控和日志

### 查看部署日志

1. 在 Vercel Dashboard，选择你的项目
2. 点击 **Deployments** 标签
3. 选择任意部署，查看构建日志

### 查看运行时日志

1. 在 Vercel Dashboard，选择你的项目
2. 点击 **Functions** 标签
3. 查看函数执行日志

## 故障排查

### 问题 1: 构建失败

**可能原因**:
- 环境变量未正确配置
- 依赖安装失败
- TypeScript 类型错误

**解决方法**:
1. 检查构建日志中的错误信息
2. 确保所有环境变量已正确设置
3. 在本地运行 `npm run build` 测试构建

### 问题 2: 无法登录

**可能原因**:
- Supabase 重定向 URL 未配置
- 环境变量未正确设置

**解决方法**:
1. 检查 Supabase 的 Redirect URLs 配置
2. 确认环境变量在 Vercel 中已正确设置
3. 检查浏览器控制台的错误信息

### 问题 3: 数据库连接失败

**可能原因**:
- Supabase URL 或 Key 错误
- RLS 策略配置问题

**解决方法**:
1. 验证环境变量值是否正确
2. 检查 Supabase Dashboard 中的 RLS 策略
3. 测试 Supabase 连接

## 性能优化建议

1. **启用 Vercel Analytics**: 在项目设置中启用 Analytics
2. **图片优化**: 使用 Next.js Image 组件
3. **缓存策略**: 配置适当的缓存头
4. **CDN**: Vercel 自动提供全球 CDN

## 安全建议

1. ✅ 不要在代码中硬编码 API 密钥
2. ✅ 使用环境变量管理敏感信息
3. ✅ 定期更新依赖包
4. ✅ 启用 Supabase RLS 策略
5. ✅ 使用强密码保护管理员账户

## 回滚部署

如果需要回滚到之前的版本：

1. 在 Vercel Dashboard，进入 **Deployments**
2. 找到要回滚的部署
3. 点击三个点菜单 > **Promote to Production**

## 支持

如果遇到问题：
1. 查看 [Vercel 文档](https://vercel.com/docs)
2. 查看 [Supabase 文档](https://supabase.com/docs)
3. 查看项目 GitHub Issues

