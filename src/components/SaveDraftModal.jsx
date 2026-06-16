import { useState } from 'react'
import { X, Mail, Phone, Save, CheckCircle, Loader2, AlertCircle } from 'lucide-react'
import { useComplaint } from '../context/ComplaintContext'
import { API_URL } from '../auth0-config'

export default function SaveDraftModal({ onClose }) {
  const [mode, setMode] = useState('email') // 'email' | 'phone'
  const [value, setValue] = useState('')
  const [status, setStatus] = useState('idle') // 'idle' | 'loading' | 'success' | 'error'
  const [errorMsg, setErrorMsg] = useState('')

  const { getDraftPayload, markDraftSaved } = useComplaint()

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!value.trim()) return
    setStatus('loading')
    setErrorMsg('')

    try {
      const payload = {
        [mode]: value.trim(),
        formState: getDraftPayload(),
      }

      const res = await fetch(`${API_URL}/api/save-draft`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        throw new Error(data.error || `Server error ${res.status}`)
      }

      markDraftSaved(mode === 'email' ? value.trim() : '')
      setStatus('success')
    } catch (err) {
      setErrorMsg(err.message || 'Something went wrong. Please try again.')
      setStatus('error')
    }
  }

  return (
    /* Backdrop */
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-white rounded-2xl shadow-modal w-full max-w-md" role="dialog" aria-modal="true">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-afca-border">
          <div className="flex items-center gap-3">
            <div className="bg-afca-navy rounded-lg p-1.5">
              <Save className="w-4 h-4 text-white" />
            </div>
            <h2 className="font-bold text-afca-navy text-lg">Save Your Draft</h2>
          </div>
          <button
            onClick={onClose}
            className="text-afca-muted hover:text-gray-700 transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-6 py-6">
          {status === 'success' ? (
            <SuccessState mode={mode} value={value} onClose={onClose} />
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <p className="text-afca-muted text-sm">
                Enter your {mode === 'email' ? 'email address' : 'mobile number'} to save your
                progress. Next time you visit, simply verify your identity using a one-time code to
                resume exactly where you left off — no password required.
              </p>

              {/* Toggle Email / Phone */}
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => { setMode('email'); setValue('') }}
                  className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-medium border transition-colors ${
                    mode === 'email'
                      ? 'bg-afca-navy text-white border-afca-navy'
                      : 'bg-white text-afca-muted border-afca-border hover:border-afca-blue'
                  }`}
                >
                  <Mail className="w-4 h-4" /> Email
                </button>
                <button
                  type="button"
                  onClick={() => { setMode('phone'); setValue('') }}
                  className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-medium border transition-colors ${
                    mode === 'phone'
                      ? 'bg-afca-navy text-white border-afca-navy'
                      : 'bg-white text-afca-muted border-afca-border hover:border-afca-blue'
                  }`}
                >
                  <Phone className="w-4 h-4" /> SMS
                </button>
              </div>

              {/* Input */}
              <div>
                <label className="form-label" htmlFor="draftContact">
                  {mode === 'email' ? 'Email Address' : 'Mobile Number'}
                </label>
                <input
                  id="draftContact"
                  type={mode === 'email' ? 'email' : 'tel'}
                  required
                  className="form-input"
                  placeholder={mode === 'email' ? 'you@example.com' : '04xx xxx xxx'}
                  value={value}
                  onChange={(e) => setValue(e.target.value)}
                  autoFocus
                />
              </div>

              {/* Error */}
              {status === 'error' && (
                <div className="flex items-start gap-2 bg-red-50 border border-red-200 rounded-lg px-4 py-3">
                  <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                  <p className="text-sm text-red-700">{errorMsg}</p>
                </div>
              )}

              {/* Privacy note */}
              <p className="text-xs text-afca-muted">
                Your contact details are stored securely and will only be used to send your access
                link. AFCA will not share your information with third parties.
              </p>

              {/* Submit */}
              <button
                type="submit"
                disabled={status === 'loading' || !value.trim()}
                className="btn-gold w-full justify-center"
              >
                {status === 'loading' ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" /> Saving…
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4" /> Save Draft & Register
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}

function SuccessState({ mode, value, onClose }) {
  return (
    <div className="text-center space-y-5">
      <div className="flex justify-center">
        <div className="bg-green-100 rounded-full p-4">
          <CheckCircle className="w-10 h-10 text-afca-success" />
        </div>
      </div>
      <div>
        <h3 className="font-bold text-afca-navy text-lg mb-2">Draft Saved!</h3>
        <p className="text-afca-muted text-sm">
          We've registered your secure portal and saved your progress.
        </p>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-left">
        <p className="text-sm text-afca-blue font-medium mb-1">How to Resume</p>
        <p className="text-sm text-afca-muted">
          When you return, click <strong>"Resume Complaint"</strong> and enter the one-time code
          sent to <strong>{value}</strong> — you'll be taken straight back to where you stopped.
        </p>
      </div>

      <button onClick={onClose} className="btn-primary w-full justify-center">
        Continue Filling Form
      </button>
    </div>
  )
}
