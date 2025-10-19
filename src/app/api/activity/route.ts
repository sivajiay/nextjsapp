import { NextResponse } from 'next/server'

const FASTAPI_BASE_URL = process.env.FASTAPI_BASE_URL || 'https://zstream-339293333933.us-central1.run.app'

export async function GET() {
  try {
    console.log('Fetching recent activity from:', `${FASTAPI_BASE_URL}/activity`)
    
    // Call your FastAPI service for recent activity
    const response = await fetch(`${FASTAPI_BASE_URL}/activity`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      cache: 'no-store',
    })

    if (!response.ok) {
      console.error(`FastAPI activity error: ${response.status} ${response.statusText}`)
      throw new Error(`FastAPI error: ${response.status}`)
    }

    const data = await response.json()
    console.log('Successfully fetched activity from FastAPI:', data)
    return NextResponse.json(data)
  } catch (error) {
    console.error('Error fetching activity from FastAPI:', error)
    
    // Return mock data as fallback
    const mockActivity = [
      {
        id: 1,
        type: 'agent_started',
        message: 'Agent started successfully',
        time: '2 minutes ago',
        status: 'success'
      },
      {
        id: 2,
        type: 'high_traffic',
        message: 'High traffic detected on streaming service',
        time: '15 minutes ago',
        status: 'warning'
      },
      {
        id: 3,
        type: 'agent_updated',
        message: 'Streaming agent updated to latest version',
        time: '1 hour ago',
        status: 'info'
      }
    ]
    
    console.log('Using mock activity data')
    return NextResponse.json(mockActivity)
  }
}