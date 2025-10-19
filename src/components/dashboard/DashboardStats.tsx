'use client'

import { useEffect, useState } from 'react'

export default function DashboardStats() {
  const [stats, setStats] = useState([
    {
      name: 'Active Voice Agents',
      value: '0',
      change: '+0%',
      changeType: 'positive',
      icon: 'M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z'
    },
    {
      name: 'Total Calls',
      value: '0',
      change: '+0%',
      changeType: 'positive',
      icon: 'M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z'
    },
    {
      name: 'Avg Call Duration',
      value: '0:00',
      change: '+0%',
      changeType: 'positive',
      icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z'
    },
    {
      name: 'Total Cost',
      value: '$0.00',
      change: '+0%',
      changeType: 'positive',
      icon: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1'
    }
  ])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchStats = async () => {
      try {
        // Fetch agents count
        const agentsResponse = await fetch('/api/agents')
        const agents = await agentsResponse.json()
        
        // Fetch calls data
        const callsResponse = await fetch('/api/calls')
        const calls = await callsResponse.json()
        
        // Calculate statistics
        const activeAgents = agents.length
        const totalCalls = calls.length
        const totalDuration = calls.reduce((acc, call) => {
          if (call.duration) {
            const [min, sec] = call.duration.split(':').slice(1, 3).map(Number)
            return acc + (min * 60 + sec)
          }
          return acc
        }, 0)
        const avgDuration = totalCalls > 0 ? Math.floor(totalDuration / totalCalls) : 0
        const totalCost = calls.reduce((acc, call) => {
          if (call.cost) {
            return acc + parseFloat(call.cost.replace('$', ''))
          }
          return acc
        }, 0)

        const updatedStats = [
          {
            name: 'Active Voice Agents',
            value: activeAgents.toString(),
            change: activeAgents > 0 ? '+100%' : '+0%',
            changeType: 'positive' as const,
            icon: 'M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z'
          },
          {
            name: 'Total Calls',
            value: totalCalls.toLocaleString(),
            change: totalCalls > 0 ? '+100%' : '+0%',
            changeType: 'positive' as const,
            icon: 'M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z'
          },
          {
            name: 'Avg Call Duration',
            value: `${Math.floor(avgDuration / 60)}:${(avgDuration % 60).toString().padStart(2, '0')}`,
            change: avgDuration > 0 ? '+100%' : '+0%',
            changeType: 'positive' as const,
            icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z'
          },
          {
            name: 'Total Cost',
            value: `$${totalCost.toFixed(2)}`,
            change: totalCost > 0 ? '+100%' : '+0%',
            changeType: 'positive' as const,
            icon: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1'
          }
        ]
        
        setStats(updatedStats)
      } catch (error) {
        console.error('Failed to fetch dashboard stats:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchStats()
  }, [])

  if (loading) {
    return (
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="dashboard-card animate-pulse">
            <div className="h-8 bg-gray-200 rounded mb-2"></div>
            <div className="h-6 bg-gray-200 rounded"></div>
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <div key={stat.name} className="dashboard-card">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <div className="flex items-center justify-center h-8 w-8 rounded-md bg-primary-500 text-white">
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={stat.icon} />
                </svg>
              </div>
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-500 dark:text-gray-400 truncate">
                  {stat.name}
                </dt>
                <dd className="flex items-baseline">
                  <div className="text-2xl font-semibold text-gray-900 dark:text-white">
                    {stat.value}
                  </div>
                  <div className={`ml-2 flex items-baseline text-sm font-semibold ${
                    stat.changeType === 'positive' 
                      ? 'text-green-600 dark:text-green-400' 
                      : 'text-red-600 dark:text-red-400'
                  }`}>
                    {stat.change}
                  </div>
                </dd>
              </dl>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}