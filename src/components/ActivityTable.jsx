import { useMemo } from 'react'
import { FaClock, FaNetworkWired } from 'react-icons/fa'

export default function ActivityTable({ activityLog = [] }) {
  const recentActivities = useMemo(() => {
    return activityLog.slice(-10).reverse()
  }, [activityLog])

  const formatDate = (isoDate) => {
    const date = new Date(isoDate)
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-8 mb-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Activity Log</h2>

      {recentActivities.length === 0 ? (
        <div className="text-center py-8">
          <p className="text-gray-500 text-lg">No activities yet</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b-2 border-gray-300">
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Action</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Date & Time</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">IP Address</th>
              </tr>
            </thead>
            <tbody>
              {recentActivities.map((activity) => (
                <tr key={activity.id} className="border-b border-gray-200 hover:bg-gray-50 transition-colors">
                  <td className="py-4 px-4">
                    <span className="inline-block bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold">
                      {activity.action}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-2">
                      <FaClock className="text-gray-500 text-sm" />
                      <span className="text-gray-700">{formatDate(activity.timestamp)}</span>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-2">
                      <FaNetworkWired className="text-gray-500 text-sm" />
                      <span className="text-gray-700 font-mono text-sm">{activity.ip}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activityLog.length > 10 && (
        <p className="text-sm text-gray-500 mt-4">Showing latest 10 activities of {activityLog.length} total</p>
      )}
    </div>
  )
}
