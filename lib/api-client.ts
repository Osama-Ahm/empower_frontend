import type { ApiResponse, PaginatedResponse } from '@/types/api'

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? '/api'

async function request<T>(endpoint: string, options?: RequestInit): Promise<ApiResponse<T>> {
  try {
    const res = await fetch(`${BASE_URL}${endpoint}`, {
      headers: { 'Content-Type': 'application/json' },
      ...options,
    })
    const data = await res.json()
    return { data, status: 'ok' }
  } catch (err) {
    return { data: null as T, error: String(err), status: 'error' }
  }
}

export const apiClient = {
  get: <T>(endpoint: string) => request<T>(endpoint),
  post: <T>(endpoint: string, body: unknown) =>
    request<T>(endpoint, { method: 'POST', body: JSON.stringify(body) }),
  patch: <T>(endpoint: string, body: unknown) =>
    request<T>(endpoint, { method: 'PATCH', body: JSON.stringify(body) }),
  delete: <T>(endpoint: string) => request<T>(endpoint, { method: 'DELETE' }),
}

// Convenience helpers that return mock data directly (swap for real API calls)
export async function fetchCustomers() {
  const { mockCustomers } = await import('@/lib/mock-data')
  return mockCustomers
}

export async function fetchCustomerById(id: string) {
  const { mockCustomers } = await import('@/lib/mock-data')
  return mockCustomers.find(c => c.id === id) ?? null
}

export async function fetchCalls() {
  const { mockCalls } = await import('@/lib/mock-data')
  return mockCalls
}

export async function fetchAgents() {
  const { mockAgents } = await import('@/lib/mock-data')
  return mockAgents
}

export async function fetchMonthlyMetrics() {
  const { mockMonthlyMetrics } = await import('@/lib/mock-data')
  return mockMonthlyMetrics
}
