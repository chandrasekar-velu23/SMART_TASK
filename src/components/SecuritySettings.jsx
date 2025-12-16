import { useState } from 'react'
import { FaLock, FaSignOutAlt, FaTrash, FaEye, FaEyeSlash } from 'react-icons/fa'

export default function SecuritySettings({ onLogout, onDeleteAccount, onChangePassword }) {
  const [showPasswordForm, setShowPasswordForm] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  })
  const [passwordMessage, setPasswordMessage] = useState('')

  const handlePasswordChange = (e) => {
    const { name, value } = e.target
    setPasswordData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handlePasswordSubmit = () => {
    if (!passwordData.currentPassword || !passwordData.newPassword || !passwordData.confirmPassword) {
      setPasswordMessage('❌ Please fill in all fields')
      return
    }

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setPasswordMessage('❌ Passwords do not match')
      return
    }

    if (passwordData.currentPassword === passwordData.newPassword) {
      setPasswordMessage('❌ New password must be different from current password')
      return
    }

    const result = onChangePassword(passwordData)
    if (result.success) {
      setPasswordMessage('✅ Password changed successfully')
      setPasswordData({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      })
      setTimeout(() => {
        setShowPasswordForm(false)
        setPasswordMessage('')
      }, 2000)
    } else {
      setPasswordMessage(result.message)
    }
  }

  const handleDeleteAccount = () => {
    const confirm = window.confirm(
      'Are you sure you want to delete your account? This action cannot be undone. All your data will be permanently removed.'
    )
    if (confirm) {
      onDeleteAccount()
    }
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Security & Account</h2>

      {/* Change Password Section */}
      <div className="mb-8 pb-8 border-b border-gray-200">
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center gap-3">
            <FaLock className="text-green-600 text-xl" />
            <div>
              <h3 className="text-lg font-bold text-gray-800">Password</h3>
              <p className="text-sm text-gray-600">Manage your account password</p>
            </div>
          </div>
          {!showPasswordForm && (
            <button
              onClick={() => setShowPasswordForm(true)}
              className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg transition-all duration-300"
            >
              Change Password
            </button>
          )}
        </div>

        {showPasswordForm && (
          <div className="bg-gray-50 p-6 rounded-lg">
            {passwordMessage && (
              <div className={`mb-4 p-3 rounded-lg ${passwordMessage.includes('✅') ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                {passwordMessage}
              </div>
            )}

            {/* Current Password */}
            <div className="mb-4">
              <label className="block text-sm font-semibold text-gray-700 mb-2">Current Password</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="currentPassword"
                  value={passwordData.currentPassword}
                  onChange={handlePasswordChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
                  placeholder="Enter current password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3 text-gray-500 hover:text-gray-700"
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
            </div>

            {/* New Password */}
            <div className="mb-4">
              <label className="block text-sm font-semibold text-gray-700 mb-2">New Password</label>
              <input
                type={showPassword ? 'text' : 'password'}
                name="newPassword"
                value={passwordData.newPassword}
                onChange={handlePasswordChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
                placeholder="Enter new password"
              />
            </div>

            {/* Confirm Password */}
            <div className="mb-6">
              <label className="block text-sm font-semibold text-gray-700 mb-2">Confirm Password</label>
              <input
                type={showPassword ? 'text' : 'password'}
                name="confirmPassword"
                value={passwordData.confirmPassword}
                onChange={handlePasswordChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
                placeholder="Confirm new password"
              />
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4">
              <button
                onClick={handlePasswordSubmit}
                className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-6 rounded-lg transition-all duration-300"
              >
                Update Password
              </button>
              <button
                onClick={() => {
                  setShowPasswordForm(false)
                  setPasswordMessage('')
                  setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' })
                }}
                className="bg-gray-400 hover:bg-gray-500 text-white font-semibold py-2 px-6 rounded-lg transition-all duration-300"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Logout Section */}
      <div className="mb-8 pb-8 border-b border-gray-200">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3">
            <FaSignOutAlt className="text-blue-600 text-xl" />
            <div>
              <h3 className="text-lg font-bold text-gray-800">Logout</h3>
              <p className="text-sm text-gray-600">Sign out from your account</p>
            </div>
          </div>
          <button
            onClick={onLogout}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition-all duration-300"
          >
            Logout
          </button>
        </div>
      </div>

      {/* Delete Account Section */}
      <div className="bg-red-50 border border-red-200 rounded-lg p-6">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3">
            <FaTrash className="text-red-600 text-xl" />
            <div>
              <h3 className="text-lg font-bold text-red-800">Delete Account</h3>
              <p className="text-sm text-red-600">Permanently delete your account and all data</p>
            </div>
          </div>
          <button
            onClick={handleDeleteAccount}
            className="bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded-lg transition-all duration-300"
          >
            Delete Account
          </button>
        </div>
      </div>
    </div>
  )
}
