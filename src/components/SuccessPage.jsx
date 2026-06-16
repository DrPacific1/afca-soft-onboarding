import { CheckCircle, ArrowRight } from 'lucide-react'
import { useComplaint } from '../context/ComplaintContext'

export default function SuccessPage() {
  const { reset } = useComplaint()

  return (
    <div className="flex-1 flex items-center justify-center p-6">
      <div className="card max-w-lg w-full text-center">
        <div className="flex justify-center mb-6">
          <div className="bg-green-100 rounded-full p-4">
            <CheckCircle className="w-12 h-12 text-afca-success" />
          </div>
        </div>

        <h1 className="text-2xl font-bold text-afca-navy mb-3">
          Complaint Submitted Successfully
        </h1>
        <p className="text-afca-muted mb-2">
          Your complaint has been received by AFCA. A confirmation will be sent to your email.
        </p>
        <p className="text-afca-muted mb-8">
          Reference number:{' '}
          <span className="font-mono font-semibold text-afca-navy">
            AFCA-{Math.random().toString(36).slice(2, 9).toUpperCase()}
          </span>
        </p>

        <div className="bg-afca-light rounded-xl p-5 text-left mb-8">
          <h3 className="font-semibold text-afca-navy mb-2">What happens next?</h3>
          <ul className="space-y-2 text-sm text-afca-muted">
            <li className="flex items-start gap-2">
              <span className="w-5 h-5 rounded-full bg-afca-navy text-white text-xs flex items-center justify-center shrink-0 mt-0.5">1</span>
              AFCA will assess your complaint within 3-5 business days.
            </li>
            <li className="flex items-start gap-2">
              <span className="w-5 h-5 rounded-full bg-afca-navy text-white text-xs flex items-center justify-center shrink-0 mt-0.5">2</span>
              The financial institution will be notified and given an opportunity to respond.
            </li>
            <li className="flex items-start gap-2">
              <span className="w-5 h-5 rounded-full bg-afca-navy text-white text-xs flex items-center justify-center shrink-0 mt-0.5">3</span>
              You will receive updates via email at each stage of the process.
            </li>
          </ul>
        </div>

        <button onClick={reset} className="btn-primary w-full justify-center">
          Start a New Complaint <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}
