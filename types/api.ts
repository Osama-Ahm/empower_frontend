export interface ApiResponse<T> {
  data: T
  error?: string
  status: 'ok' | 'error'
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  pageSize: number
  totalPages: number
}
