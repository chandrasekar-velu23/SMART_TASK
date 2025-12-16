import { useCallback } from 'react'
import { useAuth } from '../context/useAuth'
import ProfileHeader from '../components/ProfileHeader'
import InfoPanel from '../components/InfoPanel'
import ActivityTable from '../components/ActivityTable'
import SecuritySettings from '../components/SecuritySettings'


export default function Profile() {
  const { user, logout, updateUserProfile, logActivity } = useAuth()

  // Calculate task statistics from localStorage on every render for real-time accuracy
  const tasks = JSON.parse(localStorage.getItem('tasks') || '[]')
  const taskStats = {
    totalTasks: tasks.length,
    completedTasks: tasks.filter(t => t.completed).length
  }

  // Handle updating personal info
  const handleUpdateProfile = useCallback((formData) => {
    const result = updateUserProfile(formData)
    if (result.success) {
      logActivity('Profile Updated')
    }
    return result
  }, [updateUserProfile, logActivity])

  // Handle changing password
  const handleChangePassword = useCallback((passwordData) => {
    const users = JSON.parse(localStorage.getItem('users') || '[]')
    const userIndex = users.findIndex(u => u.id === user?.id)

    if (userIndex > -1) {
      if (users[userIndex].password !== passwordData.currentPassword) {
        return { success: false, message: '❌ Current password is incorrect' }
      }

      users[userIndex].password = passwordData.newPassword
      localStorage.setItem('users', JSON.stringify(users))
      logActivity('Password Changed')
      return { success: true, message: '✅ Password changed successfully' }
    }

    return { success: false, message: '❌ Failed to change password' }
  }, [user?.id, logActivity])

  // Handle deleting account
  const handleDeleteAccount = useCallback(() => {
    const users = JSON.parse(localStorage.getItem('users') || '[]')
    const filteredUsers = users.filter(u => u.id !== user?.id)
    localStorage.setItem('users', JSON.stringify(filteredUsers))
    logout()
  }, [user?.id, logout])



  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-xl text-gray-600">Loading profile...</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Profile Header */}
        <ProfileHeader
          user={user}
          tasksCompleted={taskStats.completedTasks}
          totalTasks={taskStats.totalTasks}
        />

        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column */}
          <div className="lg:col-span-2">
            {/* Personal Info */}
            <InfoPanel
              user={user}
              onUpdateProfile={handleUpdateProfile}
            />

            {/* Activity Log */}
            <ActivityTable
              activityLog={user?.activityLog || []}
            />
          </div>

          {/* Right Column */}
          <div className="lg:col-span-1 space-y-6">
            {/* Security Settings */}
            <SecuritySettings
              user={user}
              onLogout={logout}
              onDeleteAccount={handleDeleteAccount}
              onChangePassword={handleChangePassword}
            />


          </div>
        </div>
      </div>
    </div>
  )
}
