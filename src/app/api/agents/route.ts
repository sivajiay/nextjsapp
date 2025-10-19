import { NextRequest, NextResponse } from 'next/server'

// Your Z API FastAPI backend URL
const FASTAPI_BASE_URL = process.env.FASTAPI_BASE_URL || 'https://zstream-339293333933.us-central1.run.app'

export async function GET() {
  try {
    console.log('Fetching agents from Z API:', `${FASTAPI_BASE_URL}/api/v1/agents/`)
    
    // Call your Z API FastAPI service
    const response = await fetch(`${FASTAPI_BASE_URL}/api/v1/agents/`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        // Add authentication headers if needed
        // 'Authorization': `Bearer ${process.env.API_KEY}`,
      },
      // Handle CORS if needed
      cache: 'no-store',
    })

    if (!response.ok) {
      console.error(`Z API response error: ${response.status} ${response.statusText}`)
      throw new Error(`Z API error: ${response.status}`)
    }

    const data = await response.json()
    console.log('Successfully fetched agents from Z API:', data)
    return NextResponse.json(data)
  } catch (error) {
    console.error('Error fetching agents from Z API:', error)
    
    // Return mock data as fallback (matching Z API AgentDetail schema)
    const mockAgents = [
      {
        agent_name: 'Customer Support Voice Agent',
        agent_id: 'agent_12345',
        voice_id: '11labs-Cimo',
        phone_number: '+1-555-0123',
        last_modification_timestamp: '2024-10-19T10:30:00Z'
      },
      {
        agent_name: 'Sales Assistant Agent',
        agent_id: 'agent_67890',
        voice_id: '11labs-Sarah',
        phone_number: '+1-555-0124',
        last_modification_timestamp: '2024-10-19T09:15:00Z'
      },
      {
        agent_name: 'Technical Support Agent',
        agent_id: 'agent_54321',
        voice_id: 'azure-Jenny',
        phone_number: '+1-555-0125',
        last_modification_timestamp: '2024-10-19T08:45:00Z'
      }
    ]
    
    console.log('Using mock agents data (Z API format)')
    return NextResponse.json(mockAgents)
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    console.log('Creating Z API agent:', body)
    
    // Validate body matches AgentConfig schema
    const agentConfig = {
      agent_name: body.agent_name || 'Zlavox AI Agent',
      voice_id: body.voice_id || '11labs-Cimo',
      phone_number: body.phone_number || null
    }
    
    // Forward to your Z API FastAPI backend
    const response = await fetch(`${FASTAPI_BASE_URL}/api/v1/agents/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        // Add authentication headers if needed
        // 'Authorization': `Bearer ${process.env.API_KEY}`,
      },
      body: JSON.stringify(agentConfig),
    })

    if (!response.ok) {
      console.error(`Z API POST error: ${response.status} ${response.statusText}`)
      const errorText = await response.text()
      console.error('Error details:', errorText)
      throw new Error(`Z API error: ${response.status}`)
    }

    const data = await response.json()
    console.log('Successfully created Z API agent:', data)
    return NextResponse.json(data, { status: 201 })
  } catch (error) {
    console.error('Error creating Z API agent:', error)
    return NextResponse.json(
      { error: 'Failed to create agent', details: error.message },
      { status: 500 }
    )
  }
}