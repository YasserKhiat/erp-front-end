export type ApiSuccess<T> = {
  success: true
  data: T
  message?: string
  meta?: {
    page: number
    limit: number
    total: number
  }
}

export type ApiError = {
  success: false
  error: string
  message: string
}

export type ApiResponse<T> = ApiSuccess<T> | ApiError

export type UserRole = 'ADMIN' | 'MANAGER' | 'EMPLOYEE' | 'CLIENT'

export type LoginResponse = {
  accessToken: string
  user: {
    id: string
    email: string
    role: UserRole
  }
}

export type PaginationMeta = {
  page: number
  limit: number
  total: number
}
