import { signInWithPopup } from 'firebase/auth'
import { auth, googleProvider } from '../utils/firebase.js'
import api from '../utils/axios.js'

export default function App() {

  const handleLogin =  async (token) => {
    try {
      const { data } = await api.post("/auth/login", {token})
      console.log(token);
    } catch (error) {
      console.log(error);
    }
  }

  const googleLogin = async () => {
    const data = await signInWithPopup(auth, googleProvider)
    console.log(data)
    try {
      const token = await data.user.getIdToken()
      console.log(token);
      await handleLogin(token)
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <div className='w-full h-screen bg-black flex items-center justify-center'>
      <button className='w-50 h-24 bg-white' onClick={googleLogin}>
        continue with google
      </button>
    </div>
  )
}
