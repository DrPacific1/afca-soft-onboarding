export const auth0Config = {
  domain:   import.meta.env.VITE_AUTH0_DOMAIN,
  clientId: import.meta.env.VITE_AUTH0_CLIENT_ID,
  audience: import.meta.env.VITE_AUTH0_AUDIENCE,
  redirectUri: window.location.origin,
}

export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001'

// Namespace used in Auth0 Actions/Rules to surface user_metadata in the ID token.
// Must match what your Auth0 Action sets (see README).
export const METADATA_CLAIM = 'https://afca.demo/user_metadata'
