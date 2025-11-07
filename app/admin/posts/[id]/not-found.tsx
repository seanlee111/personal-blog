import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-2xl mx-auto text-center">
        <h1 className="text-4xl font-bold mb-4">文章未找到</h1>
        <p className="text-gray-600 dark:text-gray-400 mb-8">
          抱歉，您要编辑的文章不存在或您没有权限访问。
        </p>
        <Link
          href="/admin"
          className="px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
        >
          返回管理后台
        </Link>
      </div>
    </div>
  )
}

