import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import PostEditor from '../components/PostEditor'

export default async function NewPostPage() {
  const supabase = await createClient()
  
  // 检查用户是否已登录
  const { data: { user } } = await supabase.auth.getUser()
  
  if (!user) {
    redirect('/admin/login')
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">新建文章</h1>
        <PostEditor />
      </div>
    </div>
  )
}

