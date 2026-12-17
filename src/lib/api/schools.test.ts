import { describe, it, expect, vi, beforeEach } from 'vitest'
import {
  filterSchools,
  filterProvinces,
  resolveTargetCourseRoute,
  formatBenchmarkScore,
  parseAliasesInput,
  setStudentTarget,
  submitSchoolSuggestion,
  type SchoolPickerItem,
  type ProvincePickerItem,
} from './schools'

const mockRpc = vi.fn()
const mockFrom = vi.fn()

vi.mock('@/lib/supabase', () => ({
  supabase: {
    rpc: (...args: unknown[]) => mockRpc(...args),
    from: (...args: unknown[]) => mockFrom(...args),
  },
}))

const SAMPLE_SCHOOLS: SchoolPickerItem[] = [
  {
    id: 's1',
    slug: 'thpt-chuyen-ha-noi-amsterdam',
    name: 'THPT chuyên Hà Nội – Amsterdam',
    short_aliases: ['ams', 'amsterdam', 'hna'],
    province_code: 'ha-noi',
    province_name: 'Hà Nội',
    region: 'north',
    benchmark_score: 7.5,
    is_active: true,
    sort_order: 1,
    courses: [],
    total_lessons: 12,
  },
  {
    id: 's2',
    slug: 'thpt-chuyen-khoa-hoc-tu-nhien',
    name: 'THPT chuyên Khoa học Tự nhiên',
    short_aliases: ['khtn', 'hsgs'],
    province_code: 'ha-noi',
    province_name: 'Hà Nội',
    region: 'north',
    benchmark_score: null,
    is_active: true,
    sort_order: 2,
    courses: [],
    total_lessons: 16,
  },
  {
    id: 's3',
    slug: 'thpt-chuyen-le-hong-phong-tphcm',
    name: 'THPT chuyên Lê Hồng Phong',
    short_aliases: ['lhp', 'le hong phong'],
    province_code: 'tp-ho-chi-minh',
    province_name: 'TP. Hồ Chí Minh',
    region: 'south',
    benchmark_score: 7.0,
    is_active: true,
    sort_order: 17,
    courses: [],
    total_lessons: 10,
  },
]

const SAMPLE_PROVINCES: ProvincePickerItem[] = [
  {
    code: 'ha-noi',
    name: 'Hà Nội',
    region: 'north',
    is_active: true,
    sort_order: 1,
    courses: [],
    total_lessons: 8,
  },
  {
    code: 'da-nang',
    name: 'Đà Nẵng',
    region: 'central',
    is_active: true,
    sort_order: 4,
    courses: [],
    total_lessons: 6,
  },
]

describe('schools helpers & API', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('filters schools by accent-insensitive name and short aliases (ams, khtn, le hong phong)', () => {
    expect(filterSchools(SAMPLE_SCHOOLS, 'ams', 'all').map((s) => s.id)).toEqual(['s1'])
    expect(filterSchools(SAMPLE_SCHOOLS, 'khtn', 'all').map((s) => s.id)).toEqual(['s2'])
    expect(filterSchools(SAMPLE_SCHOOLS, 'le hong phong', 'all').map((s) => s.id)).toEqual(['s3'])
    expect(filterSchools(SAMPLE_SCHOOLS, '', 'south').map((s) => s.id)).toEqual(['s3'])
    expect(filterSchools(SAMPLE_SCHOOLS, 'ams', 'south')).toEqual([])
  })

  it('filters provinces by accent-insensitive query and region', () => {
    expect(filterProvinces(SAMPLE_PROVINCES, 'da nang', 'all').map((p) => p.code)).toEqual([
      'da-nang',
    ])
    expect(filterProvinces(SAMPLE_PROVINCES, '', 'north').map((p) => p.code)).toEqual(['ha-noi'])
  })

  it('resolves smart-routing for 1 course, >=2 courses, national fallback, and unavailable', () => {
    expect(
      resolveTargetCourseRoute({
        targetType: 'school',
        targetKey: 'ams',
        track: 'specialized',
        linkedCourses: [{ slug: 'chuyen-ams' }],
        nationalFallback: { slug: 'chung-chuyen' },
      }),
    ).toEqual({ kind: 'course', to: '/khoa-hoc/chuyen-ams', usedFallback: false })

    expect(
      resolveTargetCourseRoute({
        targetType: 'school',
        targetKey: 'ams',
        track: 'specialized',
        linkedCourses: [{ slug: 'c1' }, { slug: 'c2' }],
        nationalFallback: { slug: 'chung-chuyen' },
      }),
    ).toEqual({
      kind: 'list',
      to: '/khoa-hoc?school=ams&track=specialized',
      usedFallback: false,
    })

    expect(
      resolveTargetCourseRoute({
        targetType: 'province',
        targetKey: 'ha-noi',
        track: 'regular',
        linkedCourses: [{ slug: 'r1' }, { slug: 'r2' }],
        nationalFallback: null,
      }),
    ).toEqual({
      kind: 'list',
      to: '/khoa-hoc?province=ha-noi&track=regular',
      usedFallback: false,
    })

    expect(
      resolveTargetCourseRoute({
        targetType: 'school',
        targetKey: 'ams',
        track: 'specialized',
        linkedCourses: [],
        nationalFallback: { slug: 'chung-chuyen' },
      }),
    ).toEqual({ kind: 'course', to: '/khoa-hoc/chung-chuyen', usedFallback: true })

    expect(
      resolveTargetCourseRoute({
        targetType: 'school',
        targetKey: 'ams',
        track: 'specialized',
        linkedCourses: [],
        nationalFallback: null,
      }),
    ).toEqual({ kind: 'unavailable', to: null, usedFallback: false })
  })

  it('formats benchmark score with Vietnamese comma and 7,0 default', () => {
    expect(formatBenchmarkScore(null)).toBe('7,0')
    expect(formatBenchmarkScore(7.5)).toBe('7,5')
  })

  it('parses comma/semicolon aliases into deduplicated lowercase array', () => {
    expect(parseAliasesInput('Ams, AMSTERDAM; ams , hna')).toEqual(['ams', 'amsterdam', 'hna'])
  })

  it('calls set_student_target RPC with school or province', async () => {
    mockRpc.mockResolvedValueOnce({
      data: [
        {
          target_school_id: 's1',
          target_province_code: 'ha-noi',
          target_school_name: 'THPT chuyên Hà Nội – Amsterdam',
        },
      ],
      error: null,
    })

    const res = await setStudentTarget({ schoolId: 's1' })
    expect(mockRpc).toHaveBeenCalledWith('set_student_target', {
      p_school_id: 's1',
      p_province_code: null,
    })
    expect(res.target_school_name).toBe('THPT chuyên Hà Nội – Amsterdam')
  })

  it('inserts a school suggestion record', async () => {
    const single = vi.fn().mockResolvedValueOnce({
      data: { id: 'sug-1', school_name: 'THPT Chuyên Sơn La', status: 'pending' },
      error: null,
    })
    const select = vi.fn().mockReturnValue({ single })
    const insert = vi.fn().mockReturnValue({ select })
    mockFrom.mockReturnValueOnce({ insert })

    const res = await submitSchoolSuggestion({
      userId: 'u1',
      schoolName: '  THPT Chuyên Sơn La ',
      track: 'specialized',
    })
    expect(mockFrom).toHaveBeenCalledWith('school_suggestions')
    expect(res.id).toBe('sug-1')
  })
})
