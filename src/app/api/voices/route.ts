import { NextResponse } from 'next/server'

const FASTAPI_BASE_URL = process.env.FASTAPI_BASE_URL || 'https://zstream-339293333933.us-central1.run.app'

export async function GET() {
  try {
    console.log('Fetching voices from Z API:', `${FASTAPI_BASE_URL}/api/v1/voices/`)
    
    const response = await fetch(`${FASTAPI_BASE_URL}/api/v1/voices/`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      cache: 'no-store',
    })

    if (!response.ok) {
      console.error(`Z API voices error: ${response.status} ${response.statusText}`)
      throw new Error(`Z API error: ${response.status}`)
    }

    const data = await response.json()
    console.log('Successfully fetched voices from Z API:', data)
    return NextResponse.json(data)
  } catch (error) {
    console.error('Error fetching voices from Z API:', error)
    
    // Return mock data as fallback (matching Z API VoiceInfo schema)
    const mockVoices = {
      "11labs": [
        {
          voice_name: "Cimo",
          voice_id: "11labs-Cimo",
          gender: "male",
          accent: "American",
          age: "young",
          preview_audio_url: null
        },
        {
          voice_name: "Sarah",
          voice_id: "11labs-Sarah",
          gender: "female",
          accent: "British",
          age: "middle",
          preview_audio_url: null
        }
      ],
      "azure": [
        {
          voice_name: "Jenny",
          voice_id: "azure-Jenny",
          gender: "female",
          accent: "American",
          age: "young",
          preview_audio_url: null
        },
        {
          voice_name: "David",
          voice_id: "azure-David",
          gender: "male",
          accent: "Australian",
          age: "middle",
          preview_audio_url: null
        }
      ]
    }
    
    console.log('Using mock voices data (Z API format)')
    return NextResponse.json(mockVoices)
  }
}