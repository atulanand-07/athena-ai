import { useState } from 'react'
import { signInWithPopup } from 'firebase/auth'
import { auth, googleProvider } from '../utils/firebase.js'
import api from '../utils/axios.js'

export default function App() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const googleLogin = async () => {
    setLoading(true)
    setError('')

    try {
      const credential = await signInWithPopup(auth, googleProvider)
      const token = await credential.user.getIdToken()
      await api.post('/auth/login', { token })
    } catch (loginError) {
      if (loginError.code !== 'auth/popup-closed-by-user') {
        setError('Sign in failed. Check that the auth services are running, then try again.')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className='flex h-screen w-full flex-col items-center justify-center gap-4 bg-black'>
      <button className='h-24 w-50 bg-white disabled:opacity-60' disabled={loading} onClick={googleLogin}>
        {loading ? 'Signing in...' : 'Continue with Google'}
      </button>
      {error && <p className='text-sm text-red-400' role='alert'>{error}</p>}
    </div>
  )
}
