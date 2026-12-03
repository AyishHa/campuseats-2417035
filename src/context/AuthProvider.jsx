import { useEffect, useState } from 'react'
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  signOut,
  onAuthStateChanged,
  updateProfile,
} from 'firebase/auth'
import { auth } from '../firebase.js'
import { AuthContext } from './auth-context.js'
import { ensureUserProfile, subscribeToProfile } from '../services/users.js'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [profile, setProfile] = useState(null)
  const [profileError, setProfileError] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let stopProfile = () => {}
    let revision = 0

    const stopAuth = onAuthStateChanged(auth, async (firebaseUser) => {
      const current = ++revision
      stopProfile()
      setUser(firebaseUser)
      setProfile(null)
      setProfileError(null)
      setLoading(Boolean(firebaseUser))
      if (!firebaseUser) return

      try {
        await ensureUserProfile(firebaseUser)
        if (current !== revision) return
        stopProfile = subscribeToProfile(
          firebaseUser.uid,
          (value) => {
            setProfile(value)
            setProfileError(null)
            setLoading(false)
          },
          (error) => {
            setProfileError(error.message)
            setLoading(false)
          },
        )
      } catch (error) {
        if (current !== revision) return
        setProfileError(error.message)
        setLoading(false)
      }
    })

    return () => {
      revision++
      stopAuth()
      stopProfile()
    }
  }, [])

  async function register(name, email, password) {
    const credential = await createUserWithEmailAndPassword(auth, email, password)
    await updateProfile(credential.user, { displayName: name })
    await ensureUserProfile(credential.user, name)
    setUser({ ...credential.user, displayName: name })
  }

  function login(email, password) {
    return signInWithEmailAndPassword(auth, email, password)
  }

  function loginWithGoogle() {
    return signInWithPopup(auth, new GoogleAuthProvider())
  }

  function logout() {
    return signOut(auth)
  }

  const role = profile?.role ?? null
  const value = { user, profile, role, profileError, loading, register, login, loginWithGoogle, logout }
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
