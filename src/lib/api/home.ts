import { supabase } from '@/lib/supabase'

export interface HomeResumeAction {
  kind: 'resume_lesson' | 'start_target_course' | 'pick_school'
  eyebrow: string
  title: string
  to: string
}

export async function fetchHomeResumeAction(params: {
  userId: string
  targetSchoolId?: string | null
  targetProvinceCode?: string | null
}): Promise<HomeResumeAction> {
  const { userId, targetSchoolId, targetProvinceCode } = params

  // 1. Check most recent lesson progress
  const { data: latestProgress } = await supabase
    .from('lesson_progress')
    .select('lesson_id, completed_at')
    .eq('user_id', userId)
    .order('completed_at', { ascending: false })
    .limit(1)

  const recentLessonId = (latestProgress as { lesson_id: string }[] | null)?.[0]?.lesson_id
  if (recentLessonId) {
    const { data: lesson } = await supabase
      .from('lessons_view')
      .select('id, title, chapter_id, order_index')
      .eq('id', recentLessonId)
      .maybeSingle()

    if (lesson?.chapter_id) {
      const { data: chapter } = await supabase
        .from('chapters')
        .select('id, course_id')
        .eq('id', lesson.chapter_id)
        .maybeSingle()

      if (chapter?.course_id) {
        const { data: course } = await supabase
          .from('courses')
          .select('id, title, slug')
          .eq('id', chapter.course_id)
          .maybeSingle()

        if (course?.slug) {
          // Try to find the next lesson in the same chapter after the completed one
          const { data: nextLessons } = await supabase
            .from('lessons_view')
            .select('id, title, order_index')
            .eq('chapter_id', chapter.id)
            .gt('order_index', lesson.order_index ?? 0)
            .order('order_index', { ascending: true })
            .limit(1)

          const nextLesson = (nextLessons as { id: string; title: string }[] | null)?.[0]
          const targetLesson = nextLesson ?? { id: lesson.id, title: lesson.title }
          return {
            kind: 'resume_lesson',
            eyebrow: nextLesson ? 'Bài tiếp theo' : 'Đang học gần đây',
            title: targetLesson.title,
            to: `/khoa-hoc/${course.slug}?lesson=${targetLesson.id}`,
          }
        }
      }
    }
  }

  // 2. Fall back to first linked course of student's target school or province
  if (targetSchoolId) {
    const { data: link } = await supabase
      .from('school_courses')
      .select('course_id')
      .eq('school_id', targetSchoolId)
      .order('sort_order', { ascending: true })
      .limit(1)

    const courseId = (link as { course_id: string }[] | null)?.[0]?.course_id
    if (courseId) {
      const { data: course } = await supabase
        .from('courses')
        .select('title, slug')
        .eq('id', courseId)
        .eq('is_published', true)
        .maybeSingle()

      if (course?.slug) {
        return {
          kind: 'start_target_course',
          eyebrow: 'Bắt đầu học',
          title: course.title,
          to: `/khoa-hoc/${course.slug}`,
        }
      }
    }
  }

  if (targetProvinceCode) {
    const { data: link } = await supabase
      .from('province_courses')
      .select('course_id')
      .eq('province_code', targetProvinceCode)
      .order('sort_order', { ascending: true })
      .limit(1)

    const courseId = (link as { course_id: string }[] | null)?.[0]?.course_id
    if (courseId) {
      const { data: course } = await supabase
        .from('courses')
        .select('title, slug')
        .eq('id', courseId)
        .eq('is_published', true)
        .maybeSingle()

      if (course?.slug) {
        return {
          kind: 'start_target_course',
          eyebrow: 'Bắt đầu học',
          title: course.title,
          to: `/khoa-hoc/${course.slug}`,
        }
      }
    }
  }

  // 3. Brand-new student without target or progress
  return {
    kind: 'pick_school',
    eyebrow: 'Bắt đầu cùng Abu',
    title: 'Chọn trường mục tiêu để vào khoá học',
    to: '/chon-truong/chuyen-toan',
  }
}
