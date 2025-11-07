import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { format } from 'date-fns'
import { zhCN } from 'date-fns/locale'

export default async function Home() {
  const supabase = await createClient()
  
  // 获取已发布的博客文章
  const { data: posts } = await supabase
    .from('posts')
    .select('*')
    .eq('published', true)
    .order('published_at', { ascending: false })
    .limit(6)

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        {/* 欢迎区域 */}
        <section className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-primary-600 to-primary-400 bg-clip-text text-transparent">
            欢迎来到我的博客
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
            分享技术、生活与思考
          </p>
          <div className="flex gap-4 justify-center">
            <Link
              href="/resume"
              className="px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
            >
              查看简历
            </Link>
            <Link
              href="/blog"
              className="px-6 py-3 border-2 border-primary-600 text-primary-600 rounded-lg hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-colors"
            >
              浏览博客
            </Link>
          </div>
        </section>

        {/* 最新文章 */}
        <section>
          <h2 className="text-3xl font-bold mb-8">最新文章</h2>
          {posts && posts.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2">
              {posts.map((post) => (
                <Link
                  key={post.id}
                  href={`/blog/${post.slug}`}
                  className="block p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-xl transition-shadow border border-gray-200 dark:border-gray-700"
                >
                  {post.cover_image && (
                    <div className="mb-4 aspect-video bg-gray-200 dark:bg-gray-700 rounded-lg overflow-hidden">
                      <img
                        src={post.cover_image}
                        alt={post.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  <h3 className="text-xl font-semibold mb-2 line-clamp-2">
                    {post.title}
                  </h3>
                  {post.excerpt && (
                    <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-3">
                      {post.excerpt}
                    </p>
                  )}
                  {post.published_at && (
                    <p className="text-sm text-gray-500">
                      {format(new Date(post.published_at), 'yyyy年MM月dd日', { locale: zhCN })}
                    </p>
                  )}
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 text-gray-500">
              <p>暂无文章，敬请期待...</p>
            </div>
          )}
        </section>
      </div>
    </div>
  )
}

