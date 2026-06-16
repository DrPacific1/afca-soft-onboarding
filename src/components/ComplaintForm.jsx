import { useState } from 'react'
import { Save, LogIn, Shield } from 'lucide-react'
import { useAuth0 } from '@auth0/auth0-react'
import ProgressBar from './ProgressBar'
import SaveDraftModal from './SaveDraftModal'
import Step1Complainant from './steps/Step1Complainant'
import Step2Institution from './steps/Step2Institution'
import Step3Description from './steps/Step3Description'
import { useComplaint } from '../context/ComplaintContext'

const STEP_COMPONENTS = {
  1: Step1Complainant,
  2: Step2Institution,
  3: Step3Description,
}

export default function ComplaintForm() {
  const [showModal, setShowModal] = useState(false)
  const { step, draftSaved, savedEmail } = useComplaint()
  const { loginWithRedirect, isAuthenticated } = useAuth0()

  const StepComponent = STEP_COMPONENTS[step]

  const handleResume = () => {
    loginWithRedirect({
      authorizationParams: {
        connection: 'email',       // Routes Universal Login to Passwordless Email
        prompt: 'login',
        screen_hint: 'login',
      },
    })
  }

  return (
    <div className="flex-1 py-10 px-4">
      <div className="max-w-2xl mx-auto space-y-6">

        {/* Hero / Page title */}
        <div className="text-center">
          <h1 className="text-3xl font-bold text-afca-navy">Lodge a Complaint</h1>
          <p className="text-afca-muted mt-2 text-sm max-w-lg mx-auto">
            AFCA provides a free, fair, and independent service to resolve complaints about
            financial firms. Complete the form below to begin.
          </p>
        </div>

        {/* Resume Banner — shown when not authenticated and a draft was saved */}
        {!isAuthenticated && draftSaved && (
          <div className="flex items-center justify-between gap-4 bg-afca-navy text-white rounded-xl px-5 py-4">
            <div className="flex items-center gap-3">
              <Shield className="w-5 h-5 text-afca-gold shrink-0" />
              <div>
                <p className="font-semibold text-sm">You have a saved draft</p>
                <p className="text-blue-200 text-xs">
                  Verify your identity to resume from where you left off
                </p>
              </div>
            </div>
            <button onClick={handleResume} className="btn-gold shrink-0 text-sm py-2">
              <LogIn className="w-4 h-4" /> Resume
            </button>
          </div>
        )}

        {/* If not authenticated and no draft — offer Resume link */}
        {!isAuthenticated && !draftSaved && (
          <div className="flex items-center justify-between gap-4 bg-white border border-afca-border rounded-xl px-5 py-4">
            <p className="text-sm text-afca-muted">
              Returning to finish a saved complaint?
            </p>
            <button
              onClick={handleResume}
              className="text-sm font-semibold text-afca-blue hover:underline flex items-center gap-1"
            >
              <LogIn className="w-4 h-4" /> Resume Complaint
            </button>
          </div>
        )}

        {/* Main Card */}
        <div className="card">
          <ProgressBar currentStep={step} />
          <StepComponent />
        </div>

        {/* Save Draft button — always visible */}
        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => setShowModal(true)}
            className="flex items-center gap-2 text-afca-muted hover:text-afca-navy text-sm font-medium
                       border border-afca-border rounded-lg px-4 py-2 bg-white hover:border-afca-navy
                       hover:shadow-sm transition-all duration-150"
          >
            <Save className="w-4 h-4" />
            {draftSaved ? `Draft saved (${savedEmail || 'SMS'}) — Update` : 'Save Draft & Resume Later'}
          </button>
        </div>
      </div>

      {showModal && <SaveDraftModal onClose={() => setShowModal(false)} />}
    </div>
  )
}
