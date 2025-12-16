import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { FaEye, FaEyeSlash } from 'react-icons/fa'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const { login } = useAuth()

  const handleLogin = (e) => {
    e.preventDefault()
    setError('')

    if (!email || !password) {
      setError('Please enter email and password')
      return
    }

    const result = login(email, password, rememberMe)
    if (!result.success) {
      setError(result.message)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 flex flex-col items-center justify-center p-4">

      {/* App Title */}
      <div className="text-center mb-8">
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-[0.1em] text-gray-900">
          SMART TASK
        </h1>
        <p className="mt-3 text-base sm:text-lg text-gray-600 tracking-wide uppercase">
          Your Productivity Partner
        </p>
      </div>

      {/* Login Card */}
      <div className="relative">
        <div
          className="absolute -top-6 left-1/2 w-20 h-8 bg-yellow-200 opacity-60 rounded-sm shadow-lg"
          style={{ transform: 'translateX(-50%) rotateZ(-15deg)' }}
        ></div>

        <div
          className="w-96 max-w-full bg-pink-300 rounded-sm shadow-2xl transform -rotate-2 p-8"
          style={{ boxShadow: '0 20px 50px rgba(0,0,0,0.3)' }}
        >
          <h2 className="text-3xl font-semibold text-gray-800 mb-6 text-center">
            Log in
          </h2>

          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-3 py-2 rounded text-sm mb-4">
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="flex flex-col gap-4">

            {/* Email */}
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-transparent text-gray-800 placeholder-gray-600 text-base focus:outline-none pb-2 border-b-2 border-gray-800"
              required
            />

            {/* Password with Eye Icon */}
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-transparent text-gray-800 placeholder-gray-600 text-base focus:outline-none pb-2 border-b-2 border-gray-800 pr-10"
                required
              />

              <button
              type="button"
              onClick={() => setShowPassword(prev => !prev)}
              className="
                absolute right-1 top-1/2 -translate-y-1/2
                text-gray-600
                hover:text-gray-900
                transition-colors
                cursor-pointer
                bg-transparent
              "
              aria-label="Toggle password visibility"
            >
              {showPassword ? <FaEyeSlash size={18} /> : <FaEye size={18} />}
            </button>

            </div>

            {/* Forgot Password */}
            <div className="text-right">
              <Link
                to="/forgot-password"
                className="text-sm text-blue-700 hover:underline cursor-pointer"
              >
                Forgot password?
              </Link>
            </div>

            {/* Remember Me */}
            <div className="flex items-center gap-2 mt-1">
              <input
                type="checkbox"
                id="rememberMe"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-4 h-4 cursor-pointer"
              />
              <label htmlFor="rememberMe" className="text-sm text-gray-800 cursor-pointer">
                Remember me for 7 days
              </label>
            </div>

            {/* Actions */}
            <div className="flex flex-col gap-3 mt-4">
              <button
                type="submit"
                className="w-full bg-purple-500 hover:bg-purple-600 text-white font-bold py-2 rounded-full transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-lg"
              >
                GO
              </button>

              <p className="text-center text-gray-800 text-sm">
                No account?{' '}
                <Link
                  to="/register"
                  className="text-blue-700 font-semibold hover:underline cursor-pointer"
                >
                  Sign up
                </Link>
              </p>
            </div>

          </form>
        </div>
      </div>
    </div>
  )
}
