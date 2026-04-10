import axios from 'axios'
import type { AxiosError } from 'axios'
import type { ApiResponse } from './types'

const baseURL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:3000'

export const apiClient = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json',
  },
})

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('backoffice_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export class ApiClientError extends Error {
  code: string

  constructor(message: string, code = 'UNKNOWN_ERROR') {
    super(message)
    this.code = code
  }
}

export async function apiGet<T>(path: string, params?: Record<string, string | number>) {
  try {
    const response = await apiClient.get<ApiResponse<T>>(path, { params })
    const body = response.data
    if (!body.success) {
      throw new ApiClientError(body.message, body.error)
    }
    return body
  } catch (error) {
    throw mapAxiosError(error)
  }
}

export async function apiPost<TResponse, TBody>(path: string, payload: TBody) {
  try {
    const response = await apiClient.post<ApiResponse<TResponse>>(path, payload)
    const body = response.data
    if (!body.success) {
      throw new ApiClientError(body.message, body.error)
    }
    return body
  } catch (error) {
    throw mapAxiosError(error)
  }
}

function mapAxiosError(error: unknown) {
  if (axios.isAxiosError(error)) {
    const axiosError = error as AxiosError<{ error?: string; message?: string }>
    const code = axiosError.response?.data?.error ?? 'HTTP_ERROR'
    const message =
      axiosError.response?.data?.message ??
      axiosError.message ??
      'Une erreur reseau est survenue.'
    return new ApiClientError(message, code)
  }
  if (error instanceof Error) {
    return new ApiClientError(error.message)
  }
  return new ApiClientError('Erreur inattendue')
}
