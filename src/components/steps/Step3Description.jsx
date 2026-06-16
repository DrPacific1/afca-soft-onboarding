import { ChevronLeft, Send } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useComplaint } from '../../context/ComplaintContext'

const COMPLAINT_TYPES = [
  'Unauthorised transactions',
  'Fees and charges dispute',
  'Credit decision / declined application',
  'Hardship assistance not provided',
  'Privacy or data breach',
  'Poor customer service',
  'Other',
]

export default function Step3Description() {
  const { description, amount, institution, setDescription, setAmount, setStep, reset } =
    useComplaint()
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    // In a real app this would POST to AFCA's API
    reset()
    navigate('/success')
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-afca-navy">Describe Your Complaint</h2>
        <p className="text-afca-muted text-sm mt-1">
          Complaint against: <strong className="text-afca-navy">{institution}</strong>
        </p>
      </div>

      {/* Type of complaint */}
      <div>
        <label className="form-label" htmlFor="complaintType">
          Type of Complaint
        </label>
        <select id="complaintType" className="form-input" defaultValue="">
          <option value="" disabled>Select a category…</option>
          {COMPLAINT_TYPES.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
      </div>

      {/* Description */}
      <div>
        <label className="form-label" htmlFor="description">
          Complaint Description <span className="text-red-500">*</span>
        </label>
        <textarea
          id="description"
          rows={6}
          required
          className="form-input resize-none"
          placeholder="Please describe what happened, when it occurred, and what outcome you are seeking…"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <p className="text-xs text-afca-muted mt-1">{description.length} / 2000 characters</p>
      </div>

      {/* Amount */}
      <div className="sm:max-w-xs">
        <label className="form-label" htmlFor="amount">
          Amount Disputed (AUD)
        </label>
        <div className="relative">
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-afca-muted font-medium">
            $
          </span>
          <input
            id="amount"
            type="number"
            min="0"
            step="0.01"
            className="form-input pl-8"
            placeholder="0.00"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </div>
      </div>

      {/* Actions */}
      <div className="flex justify-between gap-3 pt-2">
        <button
          type="button"
          onClick={() => setStep(2)}
          className="btn-secondary"
        >
          <ChevronLeft className="w-4 h-4" /> Back
        </button>
        <button
          type="submit"
          disabled={!description.trim()}
          className="btn-primary"
        >
          Submit Complaint <Send className="w-4 h-4" />
        </button>
      </div>
    </form>
  )
}
