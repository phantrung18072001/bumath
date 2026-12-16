import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { BrowserRouter } from 'react-router-dom'
import { vi } from 'vitest'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '@/contexts/AuthContext'

const mockSignInWithIdentifier = vi.fn()

// Mock AuthContext
vi.mock('@/contexts/AuthContext', () => ({
  useAuth: vi.fn(),
}))

vi.mock('@/lib/api/auth', async () => {
  const actual = await vi.importActual<typeof import('@/lib/api/auth')>('@/lib/api/auth')
  return {
    ...actual,
    signInWithIdentifier: (...args: unknown[]) => mockSignInWithIdentifier(...args),
  }
})

// Mock react-router-dom
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom')
  return { ...actual, useNavigate: vi.fn() }
})

const mockProfile = {
  id: 'user-1',
  full_name: 'Test User',
  phone: '0912345678',
  year_of_birth: 2000,
  address: 'Test Address',
  role: 'student' as const,
  created_at: '2024-01-01T00:00:00Z',
}

describe('Login', () => {
  const mockNavigate = vi.fn()

  beforeEach(() => {
    vi.clearAllMocks()
    vi.mocked(useNavigate).mockReturnValue(mockNavigate)
  })

  async function renderLogin() {
    const { default: Login } = await import('./Login')
    return render(
      <BrowserRouter>
        <Login />
      </BrowserRouter>
    )
  }

  it('redirects to /courses when role is student', async () => {
    vi.mocked(useAuth).mockReturnValue({
      user: { id: 'user-1' } as never,
      session: {} as never,
      profile: { ...mockProfile, role: 'student' },
      loading: false,
      signOut: vi.fn(),
    })

    await renderLogin()

    await waitFor(() => {
      expect(mockNavigate).toHaveBeenCalledWith('/khoa-hoc')
    })
  })

  it('redirects to /admin/users when role is admin', async () => {
    vi.mocked(useAuth).mockReturnValue({
      user: { id: 'user-1' } as never,
      session: {} as never,
      profile: { ...mockProfile, role: 'admin' },
      loading: false,
      signOut: vi.fn(),
    })

    await renderLogin()

    await waitFor(() => {
      expect(mockNavigate).toHaveBeenCalledWith('/quan-tri/nguoi-dung')
    })
  })

  it('redirects to /quan-tri/de-thi when role is teacher', async () => {
    vi.mocked(useAuth).mockReturnValue({
      user: { id: 'user-1' } as never,
      session: {} as never,
      profile: { ...mockProfile, role: 'teacher' },
      loading: false,
      signOut: vi.fn(),
    })

    await renderLogin()

    await waitFor(() => {
      expect(mockNavigate).toHaveBeenCalledWith('/quan-tri/de-thi')
    })
  })

  it('does NOT redirect when loading is true', async () => {
    vi.mocked(useAuth).mockReturnValue({
      user: { id: 'user-1' } as never,
      session: {} as never,
      profile: mockProfile,
      loading: true,
      signOut: vi.fn(),
    })

    await renderLogin()

    await new Promise(resolve => setTimeout(resolve, 50))
    expect(mockNavigate).not.toHaveBeenCalled()
  })

  it('does NOT redirect when profile is null', async () => {
    vi.mocked(useAuth).mockReturnValue({
      user: null,
      session: null,
      profile: null,
      loading: false,
      signOut: vi.fn(),
    })

    await renderLogin()

    await new Promise(resolve => setTimeout(resolve, 50))
    expect(mockNavigate).not.toHaveBeenCalled()
  })

  it('renders forgot password link and validates email or phone identifier', async () => {
    vi.mocked(useAuth).mockReturnValue({
      user: null,
      session: null,
      profile: null,
      loading: false,
      signOut: vi.fn(),
    })
    mockSignInWithIdentifier.mockResolvedValue({ data: {}, error: null })
    const user = userEvent.setup()

    await renderLogin()

    const forgotLink = screen.getByRole('link', { name: /quên mật khẩu/i })
    expect(forgotLink).toHaveAttribute('href', '/quen-mat-khau')

    await user.type(screen.getByLabelText(/email hoặc số điện thoại/i), 'invalid-id')
    await user.type(screen.getByLabelText(/^mật khẩu$/i), 'secret123')
    await user.click(screen.getByRole('button', { name: /đăng nhập/i }))

    expect(await screen.findByText(/nhập email.*hoặc số điện thoại/i)).toBeInTheDocument()
    expect(mockSignInWithIdentifier).not.toHaveBeenCalled()

    await user.clear(screen.getByLabelText(/email hoặc số điện thoại/i))
    await user.type(screen.getByLabelText(/email hoặc số điện thoại/i), '0912345678')
    await user.click(screen.getByRole('button', { name: /đăng nhập/i }))

    await waitFor(() => {
      expect(mockSignInWithIdentifier).toHaveBeenCalledWith('0912345678', 'secret123')
    })
  })
})
