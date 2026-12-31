import { NextResponse } from 'next/server'
import { logEvent } from '@/lib/logging'

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || 'https://velociclos-api.vercel.app'

export async function GET() {
  try {
    const response = await fetch(`${BACKEND_URL}/api/youtube/channel-videos`, {
      next: { revalidate: 1800 },
    })

    if (!response.ok) {
      throw new Error(`Backend returned ${response.status}`)
    }

    return NextResponse.json(await response.json())
  } catch (error) {
    logEvent('channel_videos_proxy', 'error', 'Failed to load channel videos from backend', {
      error: error instanceof Error ? error.message : String(error),
    })
    return NextResponse.json({ error: 'Failed to fetch channel videos' }, { status: 502 })
  }
}
