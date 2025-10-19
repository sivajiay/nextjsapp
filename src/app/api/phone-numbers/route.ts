import { NextResponse } from 'next/server'

const FASTAPI_BASE_URL = process.env.FASTAPI_BASE_URL || 'https://zstream-339293333933.us-central1.run.app'

export async function GET() {
  try {
    console.log('Fetching phone numbers from Z API:', `${FASTAPI_BASE_URL}/api/v1/phone-numbers/`)
    
    const response = await fetch(`${FASTAPI_BASE_URL}/api/v1/phone-numbers/`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      cache: 'no-store',
    })

    if (!response.ok) {
      console.error(`Z API phone numbers error: ${response.status} ${response.statusText}`)
      throw new Error(`Z API error: ${response.status}`)
    }

    const data = await response.json()
    console.log('Successfully fetched phone numbers from Z API:', data)
    return NextResponse.json(data)
  } catch (error) {
    console.error('Error fetching phone numbers from Z API:', error)
    
    // Return mock phone numbers data
    const mockPhoneNumbers = [
      {
        phone_number: "+1-555-0123",
        area_code: "555",
        country: "US",
        status: "available",
        monthly_cost: "$2.00"
      },
      {
        phone_number: "+1-555-0124",
        area_code: "555",
        country: "US",
        status: "linked",
        monthly_cost: "$2.00",
        linked_agent: "agent_67890"
      },
      {
        phone_number: "+1-555-0125",
        area_code: "555",
        country: "US",
        status: "available",
        monthly_cost: "$2.00"
      }
    ]
    
    console.log('Using mock phone numbers data')
    return NextResponse.json(mockPhoneNumbers)
  }
}