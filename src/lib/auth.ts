import type { Session } from '@supabase/supabase-js'
import { supabase } from './supabase'

export async function signIn(email: string, password: string) {
  const { error } = await supabase.auth.signInWithPassword({ email, password })
  if (error) throw new Error(error.message)
}

export async function signUp(fullName: string, email: string, password: string) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { full_name: fullName },
      emailRedirectTo: window.location.origin,
    },
  })
  if (error) throw new Error(error.message)
  if (data.user && data.user.identities?.length === 0) {
    throw new Error('An account with this email already exists. Log in instead.')
  }
  return { needsEmailConfirmation: !data.session }
}

export async function signOut() {
  const { error } = await supabase.auth.signOut()
  if (!error) return
  const local = await supabase.auth.signOut({ scope: 'local' })
  if (local.error) throw new Error(local.error.message)
}

export function onSessionChange(callback: (session: Session | null) => void) {
  const { data } = supabase.auth.onAuthStateChange((_event, session) => callback(session))
  return () => data.subscription.unsubscribe()
}

export const DEMO_NAME = 'Demo Recruiter'

export async function startDemo() {
  const { error } = await supabase.auth.signInAnonymously({ options: { data: { full_name: DEMO_NAME } } })
  if (error) throw new Error(error.message)
}
