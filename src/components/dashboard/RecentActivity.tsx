export default function RecentActivity() {
  const activities = [
    {
      id: 1,
      type: 'agent_started',
      message: 'Customer Support Bot started successfully',
      time: '2 minutes ago',
      status: 'success'
    },
    {
      id: 2,
      type: 'high_traffic',
      message: 'High traffic detected on Data Analysis Agent',
      time: '15 minutes ago',
      status: 'warning'
    },
    {
      id: 3,
      type: 'agent_updated',
      message: 'Content Generator updated to v2.1.0',
      time: '1 hour ago',
      status: 'info'
    },
    {
      id: 4,
      type: 'error',
      message: 'Email Classifier experienced temporary downtime',
      time: '2 hours ago',
      status: 'error'
    },
    {
      id: 5,
      type: 'agent_created',
      message: 'New agent "Language Translator" created',
      time: '3 hours ago',
      status: 'success'
    }
  ]

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'success':
        return 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z'
      case 'warning':
        return 'M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.664-.833-2.464 0L3.34 16.5c-.77.833.192 2.5 1.732 2.5z'
      case 'error':
        return 'M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z'
      case 'info':
      default:
        return 'M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z'
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'success':
        return 'text-green-500 dark:text-green-400'
      case 'warning':
        return 'text-yellow-500 dark:text-yellow-400'
      case 'error':
        return 'text-red-500 dark:text-red-400'
      case 'info':
      default:
        return 'text-blue-500 dark:text-blue-400'
    }
  }

  return (
    <div className="dashboard-card">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-medium text-gray-900 dark:text-white">
          Recent Activity
        </h3>
        <button className="text-sm text-primary-600 hover:text-primary-700 dark:text-primary-400">
          View all
        </button>
      </div>
      
      <div className="space-y-4">
        {activities.map((activity) => (
          <div key={activity.id} className="flex items-start space-x-3">
            <div className="flex-shrink-0">
              <div className={`h-8 w-8 rounded-full flex items-center justify-center ${getStatusColor(activity.status)}`}>
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={getStatusIcon(activity.status)} />
                </svg>
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-gray-900 dark:text-white">
                {activity.message}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                {activity.time}
              </p>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
        <button className="w-full text-center text-sm text-primary-600 hover:text-primary-700 dark:text-primary-400 font-medium">
          View activity log
        </button>
      </div>
    </div>
  )
}