'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'

export default function DebugPage() {
  const [envCheck, setEnvCheck] = useState<any>(null)
  const [connectionTest, setConnectionTest] = useState<any>(null)
  const [authTest, setAuthTest] = useState<any>(null)
  const [testEmail, setTestEmail] = useState('')
  const [testPassword, setTestPassword] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    // 检查环境变量
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL
    const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
    
    setEnvCheck({
      url: url ? '✓ 已配置' : '✗ 未配置',
      urlValue: url || '未设置',
      key: key ? '✓ 已配置' : '✗ 未配置',
      keyPreview: key ? `${key.substring(0, 20)}...` : '未设置',
    })

    // 测试 Supabase 连接
    testConnection()
  }, [])

  const testConnection = async () => {
    try {
      const supabase = createClient()
      
      // 尝试获取当前用户（测试连接）
      const { data: { user }, error } = await supabase.auth.getUser()
      
      setConnectionTest({
        success: !error,
        error: error?.message || null,
        user: user ? user.email : null,
      })
    } catch (error: any) {
      setConnectionTest({
        success: false,
        error: error.message,
        user: null,
      })
    }
  }

  const testAuth = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setAuthTest(null)

    try {
      const supabase = createClient()
      
      const { data, error } = await supabase.auth.signInWithPassword({
        email: testEmail,
        password: testPassword,
      })

      if (error) {
        setAuthTest({
          success: false,
          error: error.message,
          errorCode: error.status,
          details: JSON.stringify(error, null, 2),
        })
      } else {
        setAuthTest({
          success: true,
          user: data.user ? {
            id: data.user.id,
            email: data.user.email,
            confirmed: data.user.email_confirmed_at ? '已确认' : '未确认',
          } : null,
          session: data.session ? '会话已创建' : '无会话',
        })
      }
    } catch (error: any) {
      setAuthTest({
        success: false,
        error: error.message,
        details: JSON.stringify(error, null, 2),
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto space-y-6">
        <h1 className="text-3xl font-bold mb-6">诊断页面</h1>

        {/* 环境变量检查 */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold mb-4">1. 环境变量检查</h2>
          {envCheck && (
            <div className="space-y-2 font-mono text-sm">
              <div>NEXT_PUBLIC_SUPABASE_URL: {envCheck.url}</div>
              <div className="text-gray-500 text-xs break-all">{envCheck.urlValue}</div>
              <div className="mt-4">NEXT_PUBLIC_SUPABASE_ANON_KEY: {envCheck.key}</div>
              <div className="text-gray-500 text-xs">{envCheck.keyPreview}</div>
            </div>
          )}
        </div>

        {/* 连接测试 */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold mb-4">2. Supabase 连接测试</h2>
          {connectionTest && (
            <div className="space-y-2">
              <div className={connectionTest.success ? 'text-green-600' : 'text-red-600'}>
                {connectionTest.success ? '✓ 连接成功' : '✗ 连接失败'}
              </div>
              {connectionTest.error && (
                <div className="text-red-600 text-sm">{connectionTest.error}</div>
              )}
              {connectionTest.user && (
                <div className="text-sm">当前用户: {connectionTest.user}</div>
              )}
            </div>
          )}
        </div>

        {/* 认证测试 */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold mb-4">3. 认证测试</h2>
          <form onSubmit={testAuth} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">测试邮箱</label>
              <input
                type="email"
                value={testEmail}
                onChange={(e) => setTestEmail(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white"
                placeholder="your@email.com"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">测试密码</label>
              <input
                type="password"
                value={testPassword}
                onChange={(e) => setTestPassword(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white"
                placeholder="••••••••"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:opacity-50"
            >
              {loading ? '测试中...' : '测试登录'}
            </button>
          </form>

          {authTest && (
            <div className="mt-4 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div className={authTest.success ? 'text-green-600 font-semibold' : 'text-red-600 font-semibold'}>
                {authTest.success ? '✓ 认证成功' : '✗ 认证失败'}
              </div>
              {authTest.error && (
                <div className="mt-2 text-sm">
                  <div className="font-semibold">错误信息:</div>
                  <div className="text-red-600">{authTest.error}</div>
                  {authTest.errorCode && (
                    <div className="text-xs text-gray-500">错误代码: {authTest.errorCode}</div>
                  )}
                </div>
              )}
              {authTest.user && (
                <div className="mt-2 text-sm space-y-1">
                  <div>用户ID: {authTest.user.id}</div>
                  <div>邮箱: {authTest.user.email}</div>
                  <div>邮箱状态: {authTest.user.confirmed}</div>
                  <div>会话: {authTest.session}</div>
                </div>
              )}
              {authTest.details && (
                <details className="mt-2">
                  <summary className="cursor-pointer text-sm text-gray-500">查看详细信息</summary>
                  <pre className="mt-2 text-xs bg-gray-100 dark:bg-gray-800 p-2 rounded overflow-auto">
                    {authTest.details}
                  </pre>
                </details>
              )}
            </div>
          )}
        </div>

        {/* 建议 */}
        <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4">排查建议</h2>
          <ol className="list-decimal list-inside space-y-2 text-sm">
            <li>确认 Supabase Dashboard 中已配置重定向 URL: <code className="bg-gray-200 dark:bg-gray-700 px-1 rounded">http://localhost:3000/**</code></li>
            <li>检查 Authentication &gt; Providers &gt; Email 中的邮箱确认设置</li>
            <li>在 Supabase Dashboard 的 Authentication &gt; Users 中确认用户存在且邮箱已验证</li>
            <li>尝试在 Supabase Dashboard 中重置用户密码</li>
            <li>检查浏览器控制台（F12）是否有其他错误信息</li>
          </ol>
        </div>
      </div>
    </div>
  )
}

