import { Check } from 'lucide-react'

const STEPS = [
  { id: 1, label: 'Your Details' },
  { id: 2, label: 'Institution' },
  { id: 3, label: 'Complaint' },
]

export default function ProgressBar({ currentStep }) {
  return (
    <div className="flex items-center gap-0 mb-8">
      {STEPS.map((s, idx) => {
        const done    = currentStep > s.id
        const active  = currentStep === s.id
        const pending = currentStep < s.id

        return (
          <div key={s.id} className="flex items-center flex-1 last:flex-none">
            {/* Circle */}
            <div className="flex flex-col items-center">
              <div
                className={`w-9 h-9 rounded-full flex items-center justify-center font-semibold text-sm border-2 transition-all duration-200 ${
                  done
                    ? 'bg-afca-success border-afca-success text-white'
                    : active
                    ? 'bg-afca-navy border-afca-navy text-white'
                    : 'bg-white border-afca-border text-afca-muted'
                }`}
              >
                {done ? <Check className="w-4 h-4" /> : s.id}
              </div>
              <span
                className={`mt-1.5 text-xs font-medium whitespace-nowrap ${
                  active ? 'text-afca-navy' : done ? 'text-afca-success' : 'text-afca-muted'
                }`}
              >
                {s.label}
              </span>
            </div>

            {/* Connector line */}
            {idx < STEPS.length - 1 && (
              <div
                className={`h-0.5 flex-1 mx-2 mb-4 rounded transition-all duration-300 ${
                  currentStep > s.id ? 'bg-afca-success' : 'bg-afca-border'
                }`}
              />
            )}
          </div>
        )
      })}
    </div>
  )
}
