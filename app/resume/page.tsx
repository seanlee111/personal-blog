import { createClient } from '@/lib/supabase/server'
import { format } from 'date-fns'
import { zhCN } from 'date-fns/locale'

export default async function ResumePage() {
  const supabase = await createClient()

  // 获取简历信息（假设只有一个用户，获取第一个）
  const { data: profiles } = await supabase
    .from('profiles')
    .select('*')
    .limit(1)

  const profile = profiles && profiles.length > 0 ? profiles[0] : null

  // 获取教育经历
  const { data: educations } = await supabase
    .from('educations')
    .select('*')
    .eq('profile_id', profile?.id || '')
    .order('order_index', { ascending: true })

  // 获取工作经验
  const { data: experiences } = await supabase
    .from('experiences')
    .select('*')
    .eq('profile_id', profile?.id || '')
    .order('order_index', { ascending: true })

  // 获取项目经历
  const { data: projects } = await supabase
    .from('projects')
    .select('*')
    .eq('profile_id', profile?.id || '')
    .order('order_index', { ascending: true })

  // 获取技能
  const { data: skills } = await supabase
    .from('skills')
    .select('*')
    .eq('profile_id', profile?.id || '')
    .order('order_index', { ascending: true })

  // 按类别分组技能
  const skillsByCategory = skills?.reduce((acc, skill) => {
    const category = skill.category || '其他'
    if (!acc[category]) {
      acc[category] = []
    }
    acc[category].push(skill)
    return acc
  }, {} as Record<string, Array<typeof skills[number]>>)

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        {/* 个人信息卡片 */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 mb-8">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
            {profile?.avatar_url && (
              <img
                src={profile.avatar_url}
                alt={profile.name}
                className="w-32 h-32 rounded-full object-cover border-4 border-primary-200"
              />
            )}
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-4xl font-bold mb-2">{profile?.name || '姓名'}</h1>
              <p className="text-xl text-primary-600 mb-4">{profile?.title || '职位'}</p>
              {profile?.bio && (
                <p className="text-gray-600 dark:text-gray-300 mb-4">{profile.bio}</p>
              )}
              <div className="flex flex-wrap gap-4 justify-center md:justify-start text-sm text-gray-600 dark:text-gray-400">
                {profile?.email && (
                  <span>📧 {profile.email}</span>
                )}
                {profile?.phone && (
                  <span>📱 {profile.phone}</span>
                )}
                {profile?.location && (
                  <span>📍 {profile.location}</span>
                )}
                {profile?.website && (
                  <a
                    href={profile.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary-600 hover:underline"
                  >
                    🌐 个人网站
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* 教育经历 */}
        {educations && educations.length > 0 && (
          <section className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 mb-8">
            <h2 className="text-3xl font-bold mb-6 pb-4 border-b border-gray-200 dark:border-gray-700">
              教育经历
            </h2>
            <div className="space-y-6">
              {educations.map((edu) => (
                <div key={edu.id} className="border-l-4 border-primary-500 pl-6">
                  <h3 className="text-xl font-semibold mb-1">{edu.school}</h3>
                  <p className="text-primary-600 mb-2">{edu.degree} {edu.major && `· ${edu.major}`}</p>
                  <p className="text-gray-600 dark:text-gray-400 text-sm mb-2">
                    {edu.start_date && format(new Date(edu.start_date), 'yyyy年MM月', { locale: zhCN })}
                    {edu.end_date ? ` - ${format(new Date(edu.end_date), 'yyyy年MM月', { locale: zhCN })}` : ' - 至今'}
                  </p>
                  {edu.description && (
                    <p className="text-gray-700 dark:text-gray-300">{edu.description}</p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 工作经验 */}
        {experiences && experiences.length > 0 && (
          <section className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 mb-8">
            <h2 className="text-3xl font-bold mb-6 pb-4 border-b border-gray-200 dark:border-gray-700">
              工作经验
            </h2>
            <div className="space-y-6">
              {experiences.map((exp) => (
                <div key={exp.id} className="border-l-4 border-primary-500 pl-6">
                  <h3 className="text-xl font-semibold mb-1">{exp.position}</h3>
                  <p className="text-primary-600 mb-2">{exp.company}</p>
                  <p className="text-gray-600 dark:text-gray-400 text-sm mb-2">
                    {exp.start_date && format(new Date(exp.start_date), 'yyyy年MM月', { locale: zhCN })}
                    {exp.end_date ? ` - ${format(new Date(exp.end_date), 'yyyy年MM月', { locale: zhCN })}` : ' - 至今'}
                  </p>
                  {exp.description && (
                    <p className="text-gray-700 dark:text-gray-300 whitespace-pre-line">{exp.description}</p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 项目经历 */}
        {projects && projects.length > 0 && (
          <section className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 mb-8">
            <h2 className="text-3xl font-bold mb-6 pb-4 border-b border-gray-200 dark:border-gray-700">
              项目经历
            </h2>
            <div className="grid gap-6 md:grid-cols-2">
              {projects.map((project) => (
                <div key={project.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-6 hover:shadow-md transition-shadow">
                  {project.image_url && (
                    <img
                      src={project.image_url}
                      alt={project.name}
                      className="w-full h-48 object-cover rounded-lg mb-4"
                    />
                  )}
                  <h3 className="text-xl font-semibold mb-2">{project.name}</h3>
                  {project.description && (
                    <p className="text-gray-600 dark:text-gray-400 mb-4">{project.description}</p>
                  )}
                  {project.technologies && project.technologies.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.technologies.map((tech: string, idx: number) => (
                        <span
                          key={idx}
                          className="px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full text-sm"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                  <div className="flex gap-4">
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary-600 hover:underline text-sm"
                      >
                        查看项目 →
                      </a>
                    )}
                    {project.github_url && (
                      <a
                        href={project.github_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary-600 hover:underline text-sm"
                      >
                        GitHub →
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 技能 */}
        {skills && skills.length > 0 && (
          <section className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 mb-8">
            <h2 className="text-3xl font-bold mb-6 pb-4 border-b border-gray-200 dark:border-gray-700">
              技能
            </h2>
            <div className="space-y-6">
              {skillsByCategory && Object.entries(skillsByCategory).map(([category, categorySkills]) => (
                <div key={category}>
                  <h3 className="text-xl font-semibold mb-4">{category}</h3>
                  <div className="grid gap-4 md:grid-cols-2">
                    {(categorySkills as Array<typeof skills[number]>).map((skill) => (
                      <div key={skill.id}>
                        <div className="flex justify-between items-center mb-2">
                          <span className="font-medium">{skill.name}</span>
                          {skill.proficiency !== null && (
                            <span className="text-sm text-gray-600 dark:text-gray-400">
                              {skill.proficiency}%
                            </span>
                          )}
                        </div>
                        {skill.proficiency !== null && (
                          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                            <div
                              className="bg-primary-600 h-2 rounded-full transition-all"
                              style={{ width: `${skill.proficiency}%` }}
                            />
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 空状态 */}
        {!profile && (
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-12 text-center">
            <p className="text-gray-500 text-lg">简历信息正在完善中...</p>
          </div>
        )}
      </div>
    </div>
  )
}

