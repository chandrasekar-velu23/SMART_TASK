import { useMemo } from 'react'
import { FaCheckCircle, FaFire, FaBookmark } from 'react-icons/fa'

export default function ProfileHeader({ user, tasksCompleted, totalTasks }) {
  // Calculate streak (mock logic - based on tasks completed)
  const streak = useMemo(() => {
    return Math.min(tasksCompleted, 30) // Max 30 day streak for demo
  }, [tasksCompleted])

  return (
    <div className="bg-white rounded-xl shadow-lg p-8 mb-6">
      {/* Avatar and Name Section */}
      <div className="flex items-center gap-6 mb-8">
        <img
          src={user?.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.name}`}
          alt={user?.name}
          className="w-24 h-24 rounded-full shadow-md border-4 border-green-600"
        />
        <div>
          <h1 className="text-4xl font-bold text-gray-800 mb-2">{user?.name}</h1>
          <p className="text-lg text-gray-600 mb-3">{user?.email}</p>
          <span className="inline-block bg-green-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
            {user?.role || 'Learner'}
          </span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Tasks Created */}
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-6 border-l-4 border-blue-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-semibold mb-1">Tasks Created</p>
              <p className="text-3xl font-bold text-blue-600">{totalTasks}</p>
            </div>
            <FaCheckCircle className="text-4xl text-blue-300" />
          </div>
        </div>

        {/* Tasks Completed */}
        <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-6 border-l-4 border-green-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-semibold mb-1">Completed</p>
              <p className="text-3xl font-bold text-green-600">{tasksCompleted}</p>
            </div>
            <FaCheckCircle className="text-4xl text-green-300" />
          </div>
        </div>

        {/* Streak */}
        <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg p-6 border-l-4 border-orange-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-semibold mb-1">Current Streak</p>
              <p className="text-3xl font-bold text-orange-600">{streak} days</p>
            </div>
            <FaFire className="text-4xl text-orange-300" />
          </div>
        </div>

        {/* Bookmarks */}
        <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-6 border-l-4 border-purple-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-semibold mb-1">Bookmarks</p>
              <p className="text-3xl font-bold text-purple-600">{user?.stats?.bookmarks || 0}</p>
            </div>
            <FaBookmark className="text-4xl text-purple-300" />
          </div>
        </div>
      </div>
    </div>
  )
}
