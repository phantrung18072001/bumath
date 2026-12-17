import { supabase } from '@/lib/supabase'
import { slugify } from '@/lib/slugify'
import { normalizeVietnamese, type VietnamRegion } from '@/lib/constants/provinces'
import type { CourseTrack } from '@/lib/api/courses'

export type SchoolTrack = 'specialized' | 'conditional'
export type RegionFilter = 'all' | VietnamRegion
export type SuggestionStatus = 'pending' | 'approved' | 'dismissed'

export interface ProvinceRecord {
  code: string
  name: string
  region: VietnamRegion
  is_active: boolean
  sort_order: number
}

export interface SchoolRecord {
  id: string
  slug: string
  name: string
  short_aliases: string[]
  province_code: string
  province_name?: string
  region?: VietnamRegion
  benchmark_score: number | null
  is_active: boolean
  sort_order: number
}

export interface LinkedCourseSummary {
  id: string
  title: string
  slug: string
  track: CourseTrack | null
  is_published: boolean
  lesson_count: number
}

export interface SchoolPickerItem extends SchoolRecord {
  province_name: string
  region: VietnamRegion
  courses: LinkedCourseSummary[]
  total_lessons: number
}

export interface ProvincePickerItem extends ProvinceRecord {
  courses: LinkedCourseSummary[]
  total_lessons: number
}

export interface SchoolSuggestion {
  id: string
  user_id: string | null
  school_name: string
  province_code: string | null
  province_name: string | null
  track: CourseTrack | null
  note: string | null
  status: SuggestionStatus
  created_at: string
}

export interface TargetRouteResolution {
  kind: 'course' | 'list' | 'unavailable'
  to: string | null
  usedFallback: boolean
}

export const DEFAULT_BENCHMARK_SCORE = 7.0

export function formatBenchmarkScore(score: number | null | undefined): string {
  const value = score ?? DEFAULT_BENCHMARK_SCORE
  return value.toFixed(1).replace('.', ',')
}

export function parseAliasesInput(raw: string): string[] {
  return Array.from(
    new Set(
      raw
        .split(/[,;\n]+/)
        .map((item) => item.trim().toLowerCase())
        .filter(Boolean),
    ),
  )
}

export function filterSchools(
  schools: SchoolPickerItem[],
  query: string,
  region: RegionFilter,
): SchoolPickerItem[] {
  const normalizedQuery = normalizeVietnamese(query)
  return schools.filter((school) => {
    if (region !== 'all' && school.region !== region) return false
    if (!normalizedQuery) return true
    const haystack = [school.name, school.province_name, ...(school.short_aliases ?? [])].join(' ')
    return normalizeVietnamese(haystack).includes(normalizedQuery)
  })
}

export function filterProvinces(
  provinces: ProvincePickerItem[],
  query: string,
  region: RegionFilter,
): ProvincePickerItem[] {
  const normalizedQuery = normalizeVietnamese(query)
  return provinces.filter((province) => {
    if (region !== 'all' && province.region !== region) return false
    if (!normalizedQuery) return true
    return normalizeVietnamese(`${province.name} ${province.code}`).includes(normalizedQuery)
  })
}

export function resolveTargetCourseRoute(params: {
  targetType: 'school' | 'province'
  targetKey: string
  track: CourseTrack
  linkedCourses: Pick<LinkedCourseSummary, 'slug'>[]
  nationalFallback: { slug: string } | null
}): TargetRouteResolution {
  const { targetType, targetKey, track, linkedCourses, nationalFallback } = params
  if (linkedCourses.length === 1) {
    return {
      kind: 'course',
      to: `/khoa-hoc/${linkedCourses[0].slug}`,
      usedFallback: false,
    }
  }
  if (linkedCourses.length >= 2) {
    const queryParam =
      targetType === 'school'
        ? `school=${encodeURIComponent(targetKey)}&track=${encodeURIComponent(track)}`
        : `province=${encodeURIComponent(targetKey)}&track=regular`
    return {
      kind: 'list',
      to: `/khoa-hoc?${queryParam}`,
      usedFallback: false,
    }
  }
  if (nationalFallback) {
    return {
      kind: 'course',
      to: `/khoa-hoc/${nationalFallback.slug}`,
      usedFallback: true,
    }
  }
  return {
    kind: 'unavailable',
    to: null,
    usedFallback: false,
  }
}

async function fetchLessonCountsByCourseIds(courseIds: string[]): Promise<Map<string, number>> {
  const counts = new Map<string, number>()
  if (courseIds.length === 0) return counts
  const { data: chapters } = await supabase
    .from('chapters')
    .select('id, course_id')
    .in('course_id', courseIds)
    .limit(2000)

  const chapterToCourse = new Map<string, string>()
  for (const ch of (chapters ?? []) as { id: string; course_id: string }[]) {
    chapterToCourse.set(ch.id, ch.course_id)
  }
  const chapterIds = Array.from(chapterToCourse.keys())
  if (chapterIds.length === 0) return counts

  const { data: lessons } = await supabase
    .from('lessons_view')
    .select('id, chapter_id')
    .in('chapter_id', chapterIds)
    .limit(5000)

  for (const lesson of (lessons ?? []) as { id: string; chapter_id: string }[]) {
    const courseId = chapterToCourse.get(lesson.chapter_id)
    if (courseId) {
      counts.set(courseId, (counts.get(courseId) ?? 0) + 1)
    }
  }
  return counts
}

export async function fetchSchoolPickerData(track: SchoolTrack): Promise<{
  schools: SchoolPickerItem[]
  nationalFallback: { id: string; slug: string; title: string } | null
}> {
  const [provincesRes, schoolsRes, linksRes, coursesRes] = await Promise.all([
    supabase
      .from('provinces')
      .select('code, name, region, is_active, sort_order')
      .eq('is_active', true)
      .order('sort_order', { ascending: true })
      .limit(100),
    supabase
      .from('schools')
      .select('id, slug, name, short_aliases, province_code, benchmark_score, is_active, sort_order')
      .eq('is_active', true)
      .order('sort_order', { ascending: true })
      .order('name', { ascending: true })
      .limit(500),
    supabase
      .from('school_courses')
      .select('school_id, course_id, track, sort_order')
      .eq('track', track)
      .order('sort_order', { ascending: true })
      .limit(2000),
    supabase
      .from('courses')
      .select('id, title, slug, track, is_published, is_national_fallback')
      .eq('is_published', true)
      .limit(500),
  ])

  if (provincesRes.error) throw provincesRes.error
  if (schoolsRes.error) throw schoolsRes.error
  if (linksRes.error) throw linksRes.error
  if (coursesRes.error) throw coursesRes.error

  const provinceMap = new Map<string, ProvinceRecord>()
  for (const p of (provincesRes.data ?? []) as ProvinceRecord[]) {
    provinceMap.set(p.code, p)
  }

  type RawCourse = {
    id: string
    title: string
    slug: string
    track: CourseTrack | null
    is_published: boolean
    is_national_fallback?: boolean
  }
  const courseList = (coursesRes.data ?? []) as RawCourse[]
  const courseMap = new Map<string, RawCourse>()
  for (const c of courseList) {
    courseMap.set(c.id, c)
  }

  const fallbackCourse =
    courseList.find((c) => c.is_national_fallback && c.track === track) ?? null

  const links = (linksRes.data ?? []) as { school_id: string; course_id: string }[]
  const linkedCourseIds = Array.from(
    new Set(links.map((l) => l.course_id).filter((id) => courseMap.has(id))),
  )
  const lessonCounts = await fetchLessonCountsByCourseIds(linkedCourseIds)

  const coursesBySchool = new Map<string, LinkedCourseSummary[]>()
  for (const link of links) {
    const course = courseMap.get(link.course_id)
    if (!course) continue
    const list = coursesBySchool.get(link.school_id) ?? []
    list.push({
      id: course.id,
      title: course.title,
      slug: course.slug,
      track: course.track,
      is_published: course.is_published,
      lesson_count: lessonCounts.get(course.id) ?? 0,
    })
    coursesBySchool.set(link.school_id, list)
  }

  const schools: SchoolPickerItem[] = ((schoolsRes.data ?? []) as SchoolRecord[]).map((s) => {
    const prov = provinceMap.get(s.province_code)
    const attached = coursesBySchool.get(s.id) ?? []
    const totalLessons = attached.reduce((sum, c) => sum + c.lesson_count, 0)
    return {
      ...s,
      short_aliases: s.short_aliases ?? [],
      province_name: prov?.name ?? s.province_code,
      region: prov?.region ?? 'north',
      courses: attached,
      total_lessons: totalLessons,
    }
  })

  return {
    schools,
    nationalFallback: fallbackCourse
      ? { id: fallbackCourse.id, slug: fallbackCourse.slug, title: fallbackCourse.title }
      : null,
  }
}

export async function fetchProvincePickerData(): Promise<{
  provinces: ProvincePickerItem[]
  nationalFallback: { id: string; slug: string; title: string } | null
}> {
  const [provincesRes, linksRes, coursesRes] = await Promise.all([
    supabase
      .from('provinces')
      .select('code, name, region, is_active, sort_order')
      .eq('is_active', true)
      .order('sort_order', { ascending: true })
      .order('name', { ascending: true })
      .limit(100),
    supabase
      .from('province_courses')
      .select('province_code, course_id, sort_order')
      .order('sort_order', { ascending: true })
      .limit(1000),
    supabase
      .from('courses')
      .select('id, title, slug, track, is_published, is_national_fallback')
      .eq('is_published', true)
      .limit(500),
  ])

  if (provincesRes.error) throw provincesRes.error
  if (linksRes.error) throw linksRes.error
  if (coursesRes.error) throw coursesRes.error

  type RawCourse = {
    id: string
    title: string
    slug: string
    track: CourseTrack | null
    is_published: boolean
    is_national_fallback?: boolean
  }
  const courseList = (coursesRes.data ?? []) as RawCourse[]
  const courseMap = new Map<string, RawCourse>()
  for (const c of courseList) {
    courseMap.set(c.id, c)
  }

  const fallbackCourse =
    courseList.find((c) => c.is_national_fallback && c.track === 'regular') ?? null

  const links = (linksRes.data ?? []) as { province_code: string; course_id: string }[]
  const linkedCourseIds = Array.from(
    new Set(links.map((l) => l.course_id).filter((id) => courseMap.has(id))),
  )
  const lessonCounts = await fetchLessonCountsByCourseIds(linkedCourseIds)

  const coursesByProvince = new Map<string, LinkedCourseSummary[]>()
  for (const link of links) {
    const course = courseMap.get(link.course_id)
    if (!course) continue
    const list = coursesByProvince.get(link.province_code) ?? []
    list.push({
      id: course.id,
      title: course.title,
      slug: course.slug,
      track: course.track,
      is_published: course.is_published,
      lesson_count: lessonCounts.get(course.id) ?? 0,
    })
    coursesByProvince.set(link.province_code, list)
  }

  const provinces: ProvincePickerItem[] = ((provincesRes.data ?? []) as ProvinceRecord[]).map(
    (p) => {
      const attached = coursesByProvince.get(p.code) ?? []
      return {
        ...p,
        courses: attached,
        total_lessons: attached.reduce((sum, c) => sum + c.lesson_count, 0),
      }
    },
  )

  return {
    provinces,
    nationalFallback: fallbackCourse
      ? { id: fallbackCourse.id, slug: fallbackCourse.slug, title: fallbackCourse.title }
      : null,
  }
}

export async function countActiveSchools(): Promise<number> {
  const { count, error } = await supabase
    .from('schools')
    .select('id', { count: 'exact', head: true })
    .eq('is_active', true)
  if (error) return 0
  return count ?? 0
}

export async function setStudentTarget(params: {
  schoolId?: string | null
  provinceCode?: string | null
}): Promise<{
  target_school_id: string | null
  target_province_code: string | null
  target_school_name: string | null
}> {
  const { data, error } = await supabase.rpc('set_student_target', {
    p_school_id: params.schoolId ?? null,
    p_province_code: params.provinceCode ?? null,
  })
  if (error) throw error
  const row = Array.isArray(data) ? data[0] : data
  return {
    target_school_id: row?.target_school_id ?? null,
    target_province_code: row?.target_province_code ?? null,
    target_school_name: row?.target_school_name ?? null,
  }
}

export async function submitSchoolSuggestion(payload: {
  userId: string
  schoolName: string
  provinceCode?: string | null
  provinceName?: string | null
  track?: CourseTrack | null
  note?: string | null
}): Promise<SchoolSuggestion> {
  const { data, error } = await supabase
    .from('school_suggestions')
    .insert({
      user_id: payload.userId,
      school_name: payload.schoolName.trim(),
      province_code: payload.provinceCode || null,
      province_name: payload.provinceName?.trim() || null,
      track: payload.track ?? null,
      note: payload.note?.trim() || null,
    })
    .select('id, user_id, school_name, province_code, province_name, track, note, status, created_at')
    .single()
  if (error) throw error
  return data as SchoolSuggestion
}

export async function fetchLinkedCourseIdsByFilter(params: {
  schoolSlug?: string | null
  provinceCode?: string | null
  track?: CourseTrack | null
}): Promise<{ label: string; courseIds: string[] } | null> {
  if (params.schoolSlug) {
    const { data: school } = await supabase
      .from('schools')
      .select('id, name')
      .eq('slug', params.schoolSlug)
      .maybeSingle()
    if (!school) return null
    let query = supabase
      .from('school_courses')
      .select('course_id')
      .eq('school_id', school.id)
      .order('sort_order', { ascending: true })
      .limit(100)
    if (params.track === 'specialized' || params.track === 'conditional') {
      query = query.eq('track', params.track)
    }
    const { data: links } = await query
    return {
      label: school.name,
      courseIds: ((links ?? []) as { course_id: string }[]).map((l) => l.course_id),
    }
  }

  if (params.provinceCode) {
    const { data: province } = await supabase
      .from('provinces')
      .select('code, name')
      .eq('code', params.provinceCode)
      .maybeSingle()
    if (!province) return null
    const { data: links } = await supabase
      .from('province_courses')
      .select('course_id')
      .eq('province_code', province.code)
      .order('sort_order', { ascending: true })
      .limit(100)
    return {
      label: `Toán thường – ${province.name}`,
      courseIds: ((links ?? []) as { course_id: string }[]).map((l) => l.course_id),
    }
  }

  return null
}

// ── Admin CRUD APIs ──────────────────────────────────────────────────────────

export interface AdminSchoolRow extends SchoolRecord {
  province_name: string
  region: VietnamRegion
  specialized_course_ids: string[]
  conditional_course_ids: string[]
}

export interface AdminProvinceRow extends ProvinceRecord {
  regular_course_ids: string[]
}

export async function fetchAdminProvinces(): Promise<AdminProvinceRow[]> {
  const [provincesRes, linksRes] = await Promise.all([
    supabase
      .from('provinces')
      .select('code, name, region, is_active, sort_order')
      .order('sort_order', { ascending: true })
      .order('name', { ascending: true })
      .limit(100),
    supabase
      .from('province_courses')
      .select('province_code, course_id, sort_order')
      .order('sort_order', { ascending: true })
      .limit(1000),
  ])
  if (provincesRes.error) throw provincesRes.error
  if (linksRes.error) throw linksRes.error

  const map = new Map<string, string[]>()
  for (const l of (linksRes.data ?? []) as { province_code: string; course_id: string }[]) {
    const arr = map.get(l.province_code) ?? []
    arr.push(l.course_id)
    map.set(l.province_code, arr)
  }

  return ((provincesRes.data ?? []) as ProvinceRecord[]).map((p) => ({
    ...p,
    regular_course_ids: map.get(p.code) ?? [],
  }))
}

export async function upsertAdminProvince(payload: {
  code?: string
  name: string
  region: VietnamRegion
  is_active: boolean
  sort_order?: number
  regular_course_ids: string[]
}): Promise<ProvinceRecord> {
  const code = (payload.code?.trim() || slugify(payload.name)).toLowerCase()
  const { data, error } = await supabase
    .from('provinces')
    .upsert(
      {
        code,
        name: payload.name.trim(),
        region: payload.region,
        is_active: payload.is_active,
        sort_order: payload.sort_order ?? 100,
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'code' },
    )
    .select('code, name, region, is_active, sort_order')
    .single()
  if (error) throw error

  const { error: delErr } = await supabase
    .from('province_courses')
    .delete()
    .eq('province_code', code)
  if (delErr) throw delErr

  if (payload.regular_course_ids.length > 0) {
    const rows = payload.regular_course_ids.map((courseId, index) => ({
      province_code: code,
      course_id: courseId,
      sort_order: index,
    }))
    const { error: insErr } = await supabase.from('province_courses').insert(rows)
    if (insErr) throw insErr
  }

  return data as ProvinceRecord
}

export async function toggleProvinceActive(code: string, isActive: boolean): Promise<void> {
  const { error } = await supabase
    .from('provinces')
    .update({ is_active: isActive, updated_at: new Date().toISOString() })
    .eq('code', code)
  if (error) throw error
}

export async function deleteAdminProvince(code: string): Promise<void> {
  const { error } = await supabase.from('provinces').delete().eq('code', code)
  if (error) throw error
}

export async function fetchAdminSchools(): Promise<AdminSchoolRow[]> {
  const [provincesRes, schoolsRes, linksRes] = await Promise.all([
    supabase
      .from('provinces')
      .select('code, name, region')
      .limit(100),
    supabase
      .from('schools')
      .select('id, slug, name, short_aliases, province_code, benchmark_score, is_active, sort_order')
      .order('sort_order', { ascending: true })
      .order('name', { ascending: true })
      .limit(500),
    supabase
      .from('school_courses')
      .select('school_id, course_id, track, sort_order')
      .order('sort_order', { ascending: true })
      .limit(2000),
  ])
  if (provincesRes.error) throw provincesRes.error
  if (schoolsRes.error) throw schoolsRes.error
  if (linksRes.error) throw linksRes.error

  const provMap = new Map<string, { name: string; region: VietnamRegion }>()
  for (const p of (provincesRes.data ?? []) as { code: string; name: string; region: VietnamRegion }[]) {
    provMap.set(p.code, { name: p.name, region: p.region })
  }

  const specMap = new Map<string, string[]>()
  const condMap = new Map<string, string[]>()
  for (const l of (linksRes.data ?? []) as { school_id: string; course_id: string; track: SchoolTrack }[]) {
    const target = l.track === 'specialized' ? specMap : condMap
    const arr = target.get(l.school_id) ?? []
    arr.push(l.course_id)
    target.set(l.school_id, arr)
  }

  return ((schoolsRes.data ?? []) as SchoolRecord[]).map((s) => {
    const prov = provMap.get(s.province_code)
    return {
      ...s,
      short_aliases: s.short_aliases ?? [],
      province_name: prov?.name ?? s.province_code,
      region: prov?.region ?? 'north',
      specialized_course_ids: specMap.get(s.id) ?? [],
      conditional_course_ids: condMap.get(s.id) ?? [],
    }
  })
}

export async function saveAdminSchool(payload: {
  id?: string
  name: string
  short_aliases: string[]
  province_code: string
  benchmark_score: number | null
  is_active: boolean
  sort_order?: number
  specialized_course_ids: string[]
  conditional_course_ids: string[]
}): Promise<SchoolRecord> {
  const baseSlug = slugify(payload.name)
  let schoolId = payload.id

  if (schoolId) {
    const { data, error } = await supabase
      .from('schools')
      .update({
        name: payload.name.trim(),
        short_aliases: payload.short_aliases,
        province_code: payload.province_code,
        benchmark_score: payload.benchmark_score,
        is_active: payload.is_active,
        sort_order: payload.sort_order ?? 100,
        updated_at: new Date().toISOString(),
      })
      .eq('id', schoolId)
      .select('id, slug, name, short_aliases, province_code, benchmark_score, is_active, sort_order')
      .single()
    if (error) throw error
    schoolId = data.id
    await syncSchoolCourses(schoolId, payload.specialized_course_ids, payload.conditional_course_ids)
    return data as SchoolRecord
  }

  const slug = `${baseSlug}-${Math.random().toString(36).slice(2, 6)}`
  const { data, error } = await supabase
    .from('schools')
    .insert({
      slug,
      name: payload.name.trim(),
      short_aliases: payload.short_aliases,
      province_code: payload.province_code,
      benchmark_score: payload.benchmark_score,
      is_active: payload.is_active,
      sort_order: payload.sort_order ?? 100,
    })
    .select('id, slug, name, short_aliases, province_code, benchmark_score, is_active, sort_order')
    .single()
  if (error) throw error
  await syncSchoolCourses(data.id, payload.specialized_course_ids, payload.conditional_course_ids)
  return data as SchoolRecord
}

async function syncSchoolCourses(
  schoolId: string,
  specializedIds: string[],
  conditionalIds: string[],
): Promise<void> {
  const { error: delErr } = await supabase
    .from('school_courses')
    .delete()
    .eq('school_id', schoolId)
  if (delErr) throw delErr

  const rows = [
    ...specializedIds.map((courseId, index) => ({
      school_id: schoolId,
      course_id: courseId,
      track: 'specialized' as const,
      sort_order: index,
    })),
    ...conditionalIds.map((courseId, index) => ({
      school_id: schoolId,
      course_id: courseId,
      track: 'conditional' as const,
      sort_order: index,
    })),
  ]

  if (rows.length > 0) {
    const { error: insErr } = await supabase.from('school_courses').insert(rows)
    if (insErr) throw insErr
  }
}

export async function toggleSchoolActive(id: string, isActive: boolean): Promise<void> {
  const { error } = await supabase
    .from('schools')
    .update({ is_active: isActive, updated_at: new Date().toISOString() })
    .eq('id', id)
  if (error) throw error
}

export async function deleteAdminSchool(id: string): Promise<void> {
  const { error } = await supabase.from('schools').delete().eq('id', id)
  if (error) throw error
}

export async function fetchAdminSchoolSuggestions(): Promise<SchoolSuggestion[]> {
  const { data, error } = await supabase
    .from('school_suggestions')
    .select('id, user_id, school_name, province_code, province_name, track, note, status, created_at')
    .order('created_at', { ascending: false })
    .limit(200)
  if (error) throw error
  return (data ?? []) as SchoolSuggestion[]
}

export async function updateSchoolSuggestionStatus(
  id: string,
  status: SuggestionStatus,
): Promise<void> {
  const { error } = await supabase
    .from('school_suggestions')
    .update({ status, updated_at: new Date().toISOString() })
    .eq('id', id)
  if (error) throw error
}
