import { describe, expect, it, vi, beforeEach } from 'vitest'
import { startExamAttempt, submitExamAttempt, saveExamAttemptAnswers, fetchOpenExamSessionsForStudent, ExamApiError } from '@/lib/api/exams'

const rpcMock = vi.fn()
const fromMock = vi.fn()

vi.mock('@/lib/supabase', () => ({
  supabase: {
    rpc: (...args: unknown[]) => rpcMock(...args),
    from: (...args: unknown[]) => fromMock(...args),
    auth: { getUser: vi.fn().mockResolvedValue({ data: { user: { id: 'u1' } }, error: null }) },
  },
}))

describe('exam API', () => {
  beforeEach(() => {
    rpcMock.mockReset()
    fromMock.mockReset()
  })

  it('maps duplicate-attempt RPC failure to EXAM_ATTEMPT_ALREADY_EXISTS', async () => {
    rpcMock.mockResolvedValue({ data: null, error: { message: 'You already started this exam session.' } })

    await expect(startExamAttempt('session-1')).rejects.toMatchObject<Partial<ExamApiError>>({
      code: 'EXAM_ATTEMPT_ALREADY_EXISTS',
    })
  })

  it('maps late-submit RPC failure to EXAM_DEADLINE_PASSED', async () => {
    rpcMock.mockResolvedValue({ data: null, error: { message: 'Exam submission deadline has passed.' } })

    await expect(submitExamAttempt('attempt-1')).rejects.toMatchObject<Partial<ExamApiError>>({
      code: 'EXAM_DEADLINE_PASSED',
    })
  })

  it('startExamAttempt calls start_exam_attempt RPC, not a direct table query', async () => {
    rpcMock.mockResolvedValue({ data: 'attempt-id-123', error: null })

    const result = await startExamAttempt('session-42')

    expect(rpcMock).toHaveBeenCalledWith('start_exam_attempt', { p_session_id: 'session-42' })
    expect(result).toBe('attempt-id-123')
    // Verify no direct table access was used
    expect(fromMock).not.toHaveBeenCalled()
  })

  it('submitExamAttempt calls submit_exam_attempt RPC, not a direct table query', async () => {
    rpcMock.mockResolvedValue({ data: null, error: null })

    await submitExamAttempt('attempt-99')

    expect(rpcMock).toHaveBeenCalledWith('submit_exam_attempt', { p_attempt_id: 'attempt-99' })
    expect(fromMock).not.toHaveBeenCalled()
  })

  it('saveExamAttemptAnswers calls save_exam_attempt_answers RPC', async () => {
    rpcMock.mockResolvedValue({ data: null, error: null })
    const answers = { 'q1': 'A', 'q2': 'B' }

    await saveExamAttemptAnswers('attempt-1', answers)

    expect(rpcMock).toHaveBeenCalledWith('save_exam_attempt_answers', {
      p_attempt_id: 'attempt-1',
      p_answers: answers,
    })
    expect(fromMock).not.toHaveBeenCalled()
  })

  it('fetchOpenExamSessionsForStudent uses fetch_student_exam_sessions RPC', async () => {
    rpcMock.mockResolvedValue({ data: [], error: null })

    await fetchOpenExamSessionsForStudent()

    expect(rpcMock).toHaveBeenCalledWith(
      'fetch_student_exam_sessions',
      expect.objectContaining({ p_user_id: expect.any(String) }),
    )
    expect(fromMock).not.toHaveBeenCalled()
  })
})
