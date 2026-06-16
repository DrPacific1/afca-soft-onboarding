import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom'
import { useAuth0 } from '@auth0/auth0-react'
import { ComplaintProvider, useComplaint } from './context/ComplaintContext'
import Header from './components/Header'
import ComplaintForm from './components/ComplaintForm'
import SuccessPage from './components/SuccessPage'
import { METADATA_CLAIM } from './auth0-config'

// Handles post-login hydration from Auth0 user_metadata
function AuthHandler() {
  const { isAuthenticated, user } = useAuth0()
  const { hydrateFromMetadata } = useComplaint()
  const navigate = useNavigate()

  useEffect(() => {
    if (!isAuthenticated || !user) return

    // Auth0 Actions must add user_metadata to the ID token under this namespace claim.
    // See README for the required Action code.
    const meta = user[METADATA_CLAIM]
    if (meta?.saved_complaint_draft) {
      hydrateFromMetadata(meta.saved_complaint_draft)
      navigate('/', { replace: true })
    }
  }, [isAuthenticated, user, hydrateFromMetadata, navigate])

  return null
}

function Layout() {
  const { isLoading, error } = useAuth0()

  if (isLoading) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-10 h-10 border-4 border-afca-navy border-t-transparent rounded-full animate-spin" />
          <p className="text-afca-muted text-sm">Loading…</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="bg-white rounded-2xl shadow-card p-8 max-w-md w-full text-center">
          <p className="text-afca-error font-semibold mb-2">Authentication Error</p>
          <p className="text-afca-muted text-sm">{error.message}</p>
          <button
            className="btn-primary mt-6"
            onClick={() => window.location.replace('/')}
          >
            Try Again
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <AuthHandler />
      <Routes>
        <Route path="/"        element={<ComplaintForm />} />
        <Route path="/success" element={<SuccessPage />} />
        {/* /callback is handled automatically by @auth0/auth0-react */}
      </Routes>
      <footer className="bg-afca-navy text-blue-200 text-xs text-center py-4 mt-auto">
        © {new Date().getFullYear()} Australian Financial Complaints Authority — POC Demo
      </footer>
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <ComplaintProvider>
        <Layout />
      </ComplaintProvider>
    </BrowserRouter>
  )
}
