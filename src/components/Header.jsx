import { Shield } from 'lucide-react'
import { useAuth0 } from '@auth0/auth0-react'

export default function Header() {
  const { isAuthenticated, user, logout } = useAuth0()

  return (
    <header className="bg-afca-navy shadow-sm">
      <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="bg-afca-gold rounded-lg p-2">
            <Shield className="w-5 h-5 text-afca-navy" />
          </div>
          <div className="text-left">
            <p className="text-white font-bold text-lg leading-none">AFCA</p>
            <p className="text-blue-200 text-xs leading-none mt-0.5">
              Australian Financial Complaints Authority
            </p>
          </div>
        </div>

        {/* Auth status */}
        {isAuthenticated && (
          <div className="flex items-center gap-4">
            <span className="text-blue-200 text-sm hidden sm:block">
              {user?.email}
            </span>
            <button
              onClick={() => logout({ logoutParams: { returnTo: window.location.origin } })}
              className="text-sm text-white border border-blue-400 px-3 py-1.5 rounded-lg
                         hover:bg-blue-900 transition-colors duration-150"
            >
              Sign out
            </button>
          </div>
        )}
      </div>
    </header>
  )
}
