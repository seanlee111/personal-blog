import { redirect, notFound } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import PostEditor from '../../components/PostEditor'

export default async function EditPostPage({
  params,
}: {
  params: { id: string }
}) {
  const supabase = await createClient()
  
  // 检查用户是否已登录
  const { data: { user } } = await supabase.auth.getUser()
  
  if (!user) {
    redirect('/admin/login')
  }

  // 获取文章
  const { data: post } = await supabase
    .from('posts')
    .select('*')
    .eq('id', params.id)
    .eq('author_id', user.id)
    .single()

  if (!post) {
    notFound()
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">编辑文章</h1>
        <PostEditor post={post} />
      </div>
    </div>
  )
}

