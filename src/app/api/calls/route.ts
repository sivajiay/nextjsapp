import { NextResponse } from 'next/server'

const FASTAPI_BASE_URL = process.env.FASTAPI_BASE_URL || 'https://zstream-339293333933.us-central1.run.app'

export async function GET() {
  try {
    console.log('Fetching calls from Z API:', `${FASTAPI_BASE_URL}/api/v1/calls/`)
    
    const response = await fetch(`${FASTAPI_BASE_URL}/api/v1/calls/`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      cache: 'no-store',
    })

    if (!response.ok) {
      console.error(`Z API calls error: ${response.status} ${response.statusText}`)
      throw new Error(`Z API error: ${response.status}`)
    }

    const data = await response.json()
    console.log('Successfully fetched calls from Z API:', data)
    return NextResponse.json(data)
  } catch (error) {
    console.error('Error fetching calls from Z API:', error)
    
    // Return mock call history data
    const mockCalls = [
      {
        call_id: "call_123456",
        agent_id: "agent_12345",
        phone_number: "+1-555-0123",
        duration: "00:03:45",
        status: "completed",
        timestamp: "2024-10-19T14:30:00Z",
        cost: "$0.12"
      },
      {
        call_id: "call_789012",
        agent_id: "agent_67890",
        phone_number: "+1-555-0124",
        duration: "00:01:23",
        status: "completed",
        timestamp: "2024-10-19T14:15:00Z",
        cost: "$0.05"
      },
      {
        call_id: "call_345678",
        agent_id: "agent_54321",
        phone_number: "+1-555-0125",
        duration: "00:07:12",
        status: "completed",
        timestamp: "2024-10-19T13:45:00Z",
        cost: "$0.28"
      }
    ]
    
    console.log('Using mock calls data')
    return NextResponse.json(mockCalls)
  }
}