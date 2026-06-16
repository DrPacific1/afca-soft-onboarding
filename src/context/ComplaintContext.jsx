import { createContext, useContext, useState, useEffect, useCallback } from 'react'

const STORAGE_KEY = 'afca_complaint_draft'

const defaultState = {
  step: 1,
  complainant: { firstName: '', lastName: '', email: '', phone: '' },
  institution: '',
  description: '',
  amount: '',
  draftSaved: false,
  savedEmail: '',
}

const ComplaintContext = createContext(null)

export function ComplaintProvider({ children }) {
  const [state, setState] = useState(() => {
    try {
      const persisted = localStorage.getItem(STORAGE_KEY)
      return persisted ? { ...defaultState, ...JSON.parse(persisted) } : defaultState
    } catch {
      return defaultState
    }
  })

  // Persist to localStorage on every state change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  }, [state])

  const setStep = useCallback((step) => setState((s) => ({ ...s, step })), [])

  const updateComplainant = useCallback(
    (fields) => setState((s) => ({ ...s, complainant: { ...s.complainant, ...fields } })),
    [],
  )

  const setInstitution = useCallback(
    (institution) => setState((s) => ({ ...s, institution })),
    [],
  )

  const setDescription = useCallback(
    (description) => setState((s) => ({ ...s, description })),
    [],
  )

  const setAmount = useCallback(
    (amount) => setState((s) => ({ ...s, amount })),
    [],
  )

  const markDraftSaved = useCallback(
    (email) => setState((s) => ({ ...s, draftSaved: true, savedEmail: email })),
    [],
  )

  // Called post-login to hydrate from Auth0 user_metadata
  const hydrateFromMetadata = useCallback((metadata) => {
    if (!metadata) return
    setState((s) => ({
      ...s,
      step:        metadata.step        ?? s.step,
      institution: metadata.institution ?? s.institution,
      description: metadata.description ?? s.description,
      amount:      metadata.amount      ?? s.amount,
    }))
  }, [])

  const reset = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY)
    setState(defaultState)
  }, [])

  const getDraftPayload = useCallback(
    () => ({
      step:        state.step,
      institution: state.institution,
      description: state.description,
      amount:      state.amount,
    }),
    [state],
  )

  return (
    <ComplaintContext.Provider
      value={{
        ...state,
        setStep,
        updateComplainant,
        setInstitution,
        setDescription,
        setAmount,
        markDraftSaved,
        hydrateFromMetadata,
        reset,
        getDraftPayload,
      }}
    >
      {children}
    </ComplaintContext.Provider>
  )
}

export function useComplaint() {
  const ctx = useContext(ComplaintContext)
  if (!ctx) throw new Error('useComplaint must be used within <ComplaintProvider>')
  return ctx
}
