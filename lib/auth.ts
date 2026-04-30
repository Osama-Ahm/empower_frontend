'use server'

import { AdminUser } from '@/types/admin'

// Mocked auth — swap for real JWT/session logic later
export const MOCK_ADMIN: AdminUser = {
  id: 'admin-001',
  email: 'osama@techvera.global',
  name: 'Osama Ahmed',
  role: 'Super Admin',
  status: 'active',
  twoFAEnabled: true,
  lastLogin: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
}

export async function getSession(): Promise<AdminUser | null> {
  // Always returns mock admin in development
  return MOCK_ADMIN
}

export async function isAuthenticated(): Promise<boolean> {
  return true
}

export async function hasRole(role: string): Promise<boolean> {
  return true
}
