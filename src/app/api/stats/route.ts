import { NextResponse } from 'next/server'

const FASTAPI_BASE_URL = process.env.FASTAPI_BASE_URL || 'https://zstream-339293333933.us-central1.run.app'

export async function GET() {
  try {
    console.log('Fetching dashboard stats from:', `${FASTAPI_BASE_URL}/stats`)
    
    // Call your FastAPI service for dashboard statistics
    const response = await fetch(`${FASTAPI_BASE_URL}/stats`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      cache: 'no-store',
    })

    if (!response.ok) {
      console.error(`FastAPI stats error: ${response.status} ${response.statusText}`)
      throw new Error(`FastAPI error: ${response.status}`)
    }

    const data = await response.json()
    console.log('Successfully fetched stats from FastAPI:', data)
    return NextResponse.json(data)
  } catch (error) {
    console.error('Error fetching stats from FastAPI:', error)
    
    // Return mock data as fallback
    const mockStats = {
      activeAgents: 12,
      totalRequests: 8439,
      successRate: 98.2,
      avgResponseTime: '1.2s',
      trends: {
        activeAgents: '+2.1%',
        totalRequests: '+15.3%',
        successRate: '+0.8%',
        avgResponseTime: '-0.3s'
      }
    }
    
    console.log('Using mock stats data')
    return NextResponse.json(mockStats)
  }
}