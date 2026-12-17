import { describe, it, expect, vi, beforeEach } from 'vitest'
import { fetchHomeResumeAction } from './home'

const mockFrom = vi.fn()

vi.mock('@/lib/supabase', () => ({
  supabase: {
    from: (...args: unknown[]) => mockFrom(...args),
  },
}))

function createChain(resolvedValue: unknown) {
  const chain: Record<string, ReturnType<typeof vi.fn>> = {}
  const methods = ['select', 'eq', 'gt', 'order', 'limit', 'maybeSingle']
  for (const m of methods) {
    chain[m] = vi.fn().mockImplementation(() => {
      if (m === 'limit' || m === 'maybeSingle') {
        return Promise.resolve(resolvedValue)
      }
      return chain
    })
  }
  return chain
}

describe('fetchHomeResumeAction', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('returns pick_school CTA for a brand-new student with no progress and no target', async () => {
    mockFrom.mockReturnValueOnce(createChain({ data: [] }))

    const action = await fetchHomeResumeAction({ userId: 'u1' })
    expect(action).toEqual({
      kind: 'pick_school',
      eyebrow: 'Bắt đầu cùng Abu',
      title: 'Chọn trường mục tiêu để vào khoá học',
      to: '/chon-truong/chuyen-toan',
    })
  })

  it('returns start_target_course CTA when student has a target school course but no progress yet', async () => {
    mockFrom
      .mockReturnValueOnce(createChain({ data: [] })) // lesson_progress
      .mockReturnValueOnce(createChain({ data: [{ course_id: 'c1' }] })) // school_courses
      .mockReturnValueOnce(
        createChain({ data: { title: 'Chuyên Toán Ams', slug: 'chuyen-toan-ams' } }),
      ) // courses

    const action = await fetchHomeResumeAction({ userId: 'u1', targetSchoolId: 's1' })
    expect(action).toEqual({
      kind: 'start_target_course',
      eyebrow: 'Bắt đầu học',
      title: 'Chuyên Toán Ams',
      to: '/khoa-hoc/chuyen-toan-ams',
    })
  })

  it('returns next lesson resume CTA when student has lesson progress', async () => {
    mockFrom
      .mockReturnValueOnce(createChain({ data: [{ lesson_id: 'l1', completed_at: '2026-12-17' }] })) // lesson_progress
      .mockReturnValueOnce(
        createChain({ data: { id: 'l1', title: 'Bài 1', chapter_id: 'ch1', order_index: 1 } }),
      ) // lessons_view
      .mockReturnValueOnce(createChain({ data: { id: 'ch1', course_id: 'c1' } })) // chapters
      .mockReturnValueOnce(createChain({ data: { id: 'c1', title: 'Chuyên Ams', slug: 'chuyen-ams' } })) // courses
      .mockReturnValueOnce(createChain({ data: [{ id: 'l2', title: 'Bài 2: Phương trình vô tỉ' }] })) // next lessons_view

    const action = await fetchHomeResumeAction({ userId: 'u1' })
    expect(action).toEqual({
      kind: 'resume_lesson',
      eyebrow: 'Bài tiếp theo',
      title: 'Bài 2: Phương trình vô tỉ',
      to: '/khoa-hoc/chuyen-ams?lesson=l2',
    })
  })
})
