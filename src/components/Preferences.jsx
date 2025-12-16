import { useState } from 'react'
import { FaPalette, FaBell } from 'react-icons/fa'

export default function Preferences({ user, onUpdatePreferences }) {
  const [preferences, setPreferences] = useState({
    settings: {
      theme: user?.settings?.theme || 'light',
      notifications: {
        email: user?.settings?.notifications?.email ?? true,
        push: user?.settings?.notifications?.push ?? false
      }
    }
  })
  const [message, setMessage] = useState('')

  const handleThemeChange = (theme) => {
    setPreferences(prev => ({
      ...prev,
      settings: {
        ...prev.settings,
        theme
      }
    }))
  }

  const handleNotificationToggle = (type) => {
    setPreferences(prev => ({
      ...prev,
      settings: {
        ...prev.settings,
        notifications: {
          ...prev.settings.notifications,
          [type]: !prev.settings.notifications[type]
        }
      }
    }))
  }

  const handleSave = () => {
    const result = onUpdatePreferences(preferences)
    if (result.success) {
      setMessage('✅ Preferences updated successfully')
      setTimeout(() => setMessage(''), 3000)
    } else {
      setMessage('❌ Failed to update preferences')
    }
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Preferences</h2>

      {message && (
        <div className={`mb-4 p-3 rounded-lg ${message.includes('✅') ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
          {message}
        </div>
      )}


      <div className="mb-8 pb-8 border-b border-gray-200">
        <div className="flex items-center gap-3 mb-6">
          <FaPalette className="text-purple-600 text-xl" />
          <h3 className="text-lg font-bold text-gray-800">Theme</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          
          <div
            onClick={() => handleThemeChange('light')}
            className={`p-6 rounded-lg border-2 cursor-pointer transition-all duration-300 ${
              preferences.settings.theme === 'light'
                ? 'border-green-600 bg-green-50 shadow-md'
                : 'border-gray-300 bg-white hover:border-gray-400'
            }`}
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-white border-2 border-gray-300 rounded-full flex items-center justify-center">
                {preferences.settings.theme === 'light' && (
                  <div className="w-4 h-4 bg-green-600 rounded-full"></div>
                )}
              </div>
              <div>
                <p className="font-semibold text-gray-800">Light Mode</p>
                <p className="text-sm text-gray-600">Bright and clean interface</p>
              </div>
            </div>
          </div>

          {/* Dark Theme */}
          <div
            onClick={() => handleThemeChange('dark')}
            className={`p-6 rounded-lg border-2 cursor-pointer transition-all duration-300 ${
              preferences.settings.theme === 'dark'
                ? 'border-green-600 bg-green-50 shadow-md'
                : 'border-gray-300 bg-white hover:border-gray-400'
            }`}
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-white border-2 border-gray-300 rounded-full flex items-center justify-center">
                {preferences.settings.theme === 'dark' && (
                  <div className="w-4 h-4 bg-green-600 rounded-full"></div>
                )}
              </div>
              <div>
                <p className="font-semibold text-gray-800">Dark Mode</p>
                <p className="text-sm text-gray-600">Easy on the eyes at night</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Notification Preferences */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-6">
          <FaBell className="text-yellow-600 text-xl" />
          <h3 className="text-lg font-bold text-gray-800">Notifications</h3>
        </div>

        <div className="space-y-4">
          {/* Email Notifications */}
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div>
              <p className="font-semibold text-gray-800">Email Notifications</p>
              <p className="text-sm text-gray-600">Receive task updates via email</p>
            </div>
            <label className="flex items-center cursor-pointer">
              <div className="relative">
                <input
                  type="checkbox"
                  checked={preferences.settings.notifications.email}
                  onChange={() => handleNotificationToggle('email')}
                  className="sr-only"
                />
                <div className={`block w-10 h-6 rounded-full transition-colors ${
                  preferences.settings.notifications.email ? 'bg-green-600' : 'bg-gray-300'
                }`}></div>
                <div className={`absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform ${
                  preferences.settings.notifications.email ? 'translate-x-4' : ''
                }`}></div>
              </div>
            </label>
          </div>

          {/* Push Notifications */}
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div>
              <p className="font-semibold text-gray-800">Push Notifications</p>
              <p className="text-sm text-gray-600">Receive push notifications on your device</p>
            </div>
            <label className="flex items-center cursor-pointer">
              <div className="relative">
                <input
                  type="checkbox"
                  checked={preferences.settings.notifications.push}
                  onChange={() => handleNotificationToggle('push')}
                  className="sr-only"
                />
                <div className={`block w-10 h-6 rounded-full transition-colors ${
                  preferences.settings.notifications.push ? 'bg-green-600' : 'bg-gray-300'
                }`}></div>
                <div className={`absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform ${
                  preferences.settings.notifications.push ? 'translate-x-4' : ''
                }`}></div>
              </div>
            </label>
          </div>
        </div>
      </div>

      {/* Save Button */}
      <button
        onClick={handleSave}
        className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300"
      >
        Save Preferences
      </button>
    </div>
  )
}
