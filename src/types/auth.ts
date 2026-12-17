export interface Profile {
  id: string
  full_name: string
  phone: string
  year_of_birth: number
  address: string
  role: 'student' | 'teacher' | 'admin'
  created_at: string
  student_code?: string | null
  target_school_id?: string | null
  target_province_code?: string | null
  target_school_name?: string | null
  tuition_status?: 'free' | 'installment_1_active' | 'installment_1_overdue' | 'paid_full' | null
  tuition_due_at?: string | null
}

export interface AuthContextValue {
  user: import('@supabase/supabase-js').User | null
  session: import('@supabase/supabase-js').Session | null
  profile: Profile | null
  loading: boolean
  signOut: () => Promise<void>
  refreshProfile?: () => Promise<void>
}
