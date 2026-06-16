import { Building2, ChevronRight, ChevronLeft } from 'lucide-react'
import { useComplaint } from '../../context/ComplaintContext'

const INSTITUTIONS = [
  { id: 'CBA',       name: 'Commonwealth Bank',  abbr: 'CBA',       color: 'bg-yellow-400' },
  { id: 'Westpac',   name: 'Westpac Banking',     abbr: 'WBC',       color: 'bg-red-600' },
  { id: 'ANZ',       name: 'ANZ Bank',             abbr: 'ANZ',       color: 'bg-blue-700' },
  { id: 'NAB',       name: 'National Australia Bank', abbr: 'NAB',   color: 'bg-red-700' },
  { id: 'Macquarie', name: 'Macquarie Bank',       abbr: 'MQG',       color: 'bg-gray-800' },
  { id: 'Other',     name: 'Other Institution',    abbr: '...',       color: 'bg-gray-400' },
]

export default function Step2Institution() {
  const { institution, setInstitution, setStep } = useComplaint()

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-afca-navy">Select Financial Institution</h2>
        <p className="text-afca-muted text-sm mt-1">
          Which Australian financial institution is your complaint against?
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {INSTITUTIONS.map((inst) => (
          <button
            key={inst.id}
            type="button"
            onClick={() => setInstitution(inst.id)}
            className={`relative flex flex-col items-center gap-3 p-5 rounded-xl border-2 transition-all duration-150
              focus:outline-none focus:ring-2 focus:ring-afca-blue focus:ring-offset-2
              ${
                institution === inst.id
                  ? 'border-afca-blue bg-blue-50 shadow-md'
                  : 'border-afca-border bg-white hover:border-blue-300 hover:shadow-sm'
              }`}
          >
            {/* Badge */}
            <div
              className={`w-12 h-12 rounded-xl ${inst.color} flex items-center justify-center`}
            >
              {inst.id === 'Other' ? (
                <Building2 className="w-6 h-6 text-white" />
              ) : (
                <span className="text-white font-bold text-xs">{inst.abbr}</span>
              )}
            </div>
            <span className="text-sm font-medium text-gray-800 text-center leading-tight">
              {inst.name}
            </span>
            {institution === inst.id && (
              <span className="absolute top-2 right-2 w-4 h-4 bg-afca-blue rounded-full flex items-center justify-center">
                <svg className="w-2.5 h-2.5 text-white" fill="currentColor" viewBox="0 0 12 12">
                  <path d="M10 3L5 8.5 2 5.5" stroke="white" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Actions */}
      <div className="flex justify-between gap-3 pt-2">
        <button
          type="button"
          onClick={() => setStep(1)}
          className="btn-secondary"
        >
          <ChevronLeft className="w-4 h-4" /> Back
        </button>
        <button
          type="button"
          onClick={() => setStep(3)}
          disabled={!institution}
          className="btn-primary"
        >
          Next: Describe Complaint <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}
