import { useAuth0 } from '@auth0/auth0-react'

/**
 * Wrap any route element with this to require authentication.
 * Unauthenticated users are redirected to Auth0 Passwordless login.
 *
 * Usage:
 *   <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
 */
export default function ProtectedRoute({ children }) {
  const { isAuthenticated, isLoading, loginWithRedirect } = useAuth0()

  if (isLoading) return null

  if (!isAuthenticated) {
    loginWithRedirect({
      authorizationParams: {
        connection: 'email',
        prompt: 'login',
      },
    })
    return null
  }

  return children
}
