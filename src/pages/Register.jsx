import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { FaEye, FaEyeSlash } from 'react-icons/fa'

export default function Register() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  })
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const { register } = useAuth()
  const navigate = useNavigate()

  // Derived state to check if passwords match
  const passwordsMatch =
    formData.password === formData.confirmPassword && formData.password.length > 0

  // Only show validation message after the user has interacted with the confirm password field
  const showPasswordMismatch =
    formData.confirmPassword.length > 0 && !passwordsMatch

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    setError('')
  }

  const handleRegister = (e) => {
    e.preventDefault()

    // Since button is disabled, this is a fallback check
    if (!passwordsMatch) {
      setError('Passwords do not match')
      return
    }

    setError('')
    setSuccess('')

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters')
      return
    }

    const result = register(
      formData.name,
      formData.email,
      formData.password
    )

    if (result.success) {
      setSuccess('Registration successful! Redirecting to login...')
      setTimeout(() => navigate('/login'), 1500)
    } else {
      setError(result.message)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 flex flex-col items-center justify-center p-4">

      {/* 🔹 TITLE & SUBTITLE */}
      <div className="text-center mb-8">
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-[0.2em] text-gray-900">
          SMART TASK
        </h1>
        <p className="mt-3 text-base sm:text-lg text-gray-600 tracking-wide uppercase">
          Your Productivity Partner
        </p>
      </div>

      {/* 🔹 REGISTER CARD */}
      <div className="relative">
        {/* Sticky tape */}
        <div
          className="absolute -top-6 left-1/2 w-20 h-8 bg-yellow-200 opacity-60 rounded-sm shadow-lg"
          style={{ transform: 'translateX(-50%) rotateZ(-15deg)' }}
        ></div>

        <div
          className="w-96 max-w-full bg-pink-300 rounded-sm shadow-2xl transform -rotate-2 p-8"
          style={{ boxShadow: '0 20px 50px rgba(0,0,0,0.3)' }}
        >
          <h2 className="text-3xl font-semibold text-gray-800 mb-6 text-center">
            Sign Up
          </h2>

          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-3 py-2 rounded text-sm mb-4">
              {error}
            </div>
          )}
          {success && (
            <div className="bg-green-100 border border-green-400 text-green-700 px-3 py-2 rounded text-sm mb-4">
              {success}
            </div>
          )}

          <form onSubmit={handleRegister} className="flex flex-col gap-4">

            {/* Full Name */}
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
              className="w-full bg-transparent text-gray-800 placeholder-gray-600 text-base focus:outline-none pb-2 border-b-2 border-gray-800"
              required
            />

            {/* Email */}
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              className="w-full bg-transparent text-gray-800 placeholder-gray-600 text-base focus:outline-none pb-2 border-b-2 border-gray-800"
              required
            />

            {/* Password */}
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                placeholder="Password (min. 6 characters)"
                value={formData.password}
                onChange={handleChange}
                className="w-full bg-transparent text-gray-800 placeholder-gray-600 text-base focus:outline-none pb-2 border-b-2 border-gray-800 pr-10"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(prev => !prev)}
                className="absolute right-1 top-1/2 -translate-y-1/2 text-gray-600 hover:text-gray-900 cursor-pointer bg-transparent transition-colors"
                aria-label="Toggle password visibility"
              >
                {showPassword ? <FaEyeSlash size={18} /> : <FaEye size={18} />}
              </button>
            </div>

            {/* Confirm Password */}
            <div className="relative">
              <input
                type={showConfirmPassword ? 'text' : 'password'}
                name="confirmPassword"
                placeholder="Confirm Password"
                value={formData.confirmPassword}
                onChange={handleChange}
                className="w-full bg-transparent text-gray-800 placeholder-gray-600 text-base focus:outline-none pb-2 border-b-2 border-gray-800 pr-10"
                required
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(prev => !prev)}
                className="absolute right-1 top-1/2 -translate-y-1/2 text-gray-600 hover:text-gray-900 cursor-pointer bg-transparent transition-colors"
                aria-label="Toggle confirm password visibility"
              >
                {showConfirmPassword ? <FaEyeSlash size={18} /> : <FaEye size={18} />}
              </button>
            </div>
            
            {/* Password Match Visual Feedback */}
            {showPasswordMismatch && (
                <p className="text-xs text-red-600 font-semibold mt-1">
                  Passwords do not match.
                </p>
            )}

            {/* Actions */}
            <div className="flex flex-col gap-3 mt-4">
              <button
                type="submit"
                disabled={!passwordsMatch}
                className={`w-full text-white font-bold py-2 rounded-full transition-all duration-300 transform active:scale-95 shadow-lg ${
                  passwordsMatch
                    ? 'bg-purple-500 hover:bg-purple-600 hover:scale-105 cursor-pointer'
                    : 'bg-gray-400 cursor-not-allowed'
                }`}
              >
                Sign Up
              </button>

              <p className="text-center text-gray-800 text-sm">
                Already have an account?{' '}
                <Link
                  to="/login"
                  className="text-blue-700 font-semibold hover:underline cursor-pointer"
                >
                  Log in
                </Link>
              </p>
            </div>

          </form>
        </div>
      </div>
    </div>
  )
}
