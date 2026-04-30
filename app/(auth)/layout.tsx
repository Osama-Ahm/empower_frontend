// Shared auth layout — mocked auth always passes
// In production: check session cookie here and redirect to /login if not authenticated
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
