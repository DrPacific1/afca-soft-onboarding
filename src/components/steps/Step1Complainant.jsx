import { User, Mail, Phone, Info } from 'lucide-react'
import { useComplaint } from '../../context/ComplaintContext'

export default function Step1Complainant() {
  const { complainant, updateComplainant, setStep } = useComplaint()

  const handleChange = (e) => updateComplainant({ [e.target.name]: e.target.value })

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-afca-navy">Your Details</h2>
        <p className="text-afca-muted text-sm mt-1">
          This information helps AFCA identify and contact you. All fields are optional — you can
          continue anonymously.
        </p>
      </div>

      {/* Anonymous notice */}
      <div className="flex items-start gap-3 bg-blue-50 border border-blue-200 rounded-xl p-4">
        <Info className="w-5 h-5 text-afca-blue shrink-0 mt-0.5" />
        <p className="text-sm text-afca-blue">
          <strong>Anonymous lodgement supported.</strong> You may skip these fields and proceed
          directly. If you'd like to save your progress and resume later, you'll be asked for an
          email address at that point.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* First Name */}
        <div>
          <label className="form-label" htmlFor="firstName">
            <User className="w-3.5 h-3.5 inline mr-1 mb-0.5" />
            First Name
          </label>
          <input
            id="firstName"
            name="firstName"
            type="text"
            className="form-input"
            placeholder="Jane"
            value={complainant.firstName}
            onChange={handleChange}
            autoComplete="given-name"
          />
        </div>

        {/* Last Name */}
        <div>
          <label className="form-label" htmlFor="lastName">
            Last Name
          </label>
          <input
            id="lastName"
            name="lastName"
            type="text"
            className="form-input"
            placeholder="Smith"
            value={complainant.lastName}
            onChange={handleChange}
            autoComplete="family-name"
          />
        </div>

        {/* Email */}
        <div>
          <label className="form-label" htmlFor="email">
            <Mail className="w-3.5 h-3.5 inline mr-1 mb-0.5" />
            Email Address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            className="form-input"
            placeholder="jane.smith@example.com"
            value={complainant.email}
            onChange={handleChange}
            autoComplete="email"
          />
        </div>

        {/* Phone */}
        <div>
          <label className="form-label" htmlFor="phone">
            <Phone className="w-3.5 h-3.5 inline mr-1 mb-0.5" />
            Phone Number
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            className="form-input"
            placeholder="04xx xxx xxx"
            value={complainant.phone}
            onChange={handleChange}
            autoComplete="tel"
          />
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row justify-between gap-3 pt-2">
        <button
          type="button"
          onClick={() => setStep(2)}
          className="btn-secondary w-full sm:w-auto justify-center order-2 sm:order-1"
        >
          Skip — Continue Anonymously
        </button>
        <button
          type="button"
          onClick={() => setStep(2)}
          className="btn-primary w-full sm:w-auto justify-center order-1 sm:order-2"
        >
          Next: Select Institution
        </button>
      </div>
    </div>
  )
}
