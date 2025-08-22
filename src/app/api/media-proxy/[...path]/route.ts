import { NextRequest, NextResponse } from 'next/server'

export async function GET(
  request: NextRequest,
  { params }: { params: { path: string[] } }
) {
  try {
    const path = params.path.join('/')
    const imageUrl = `https://assets.athletepath.pro/${path}`
    
    console.log('Proxying image request:', imageUrl)
    
    const response = await fetch(imageUrl)
    
    if (!response.ok) {
      return new NextResponse('Image not found', { status: 404 })
    }
    
    const imageBuffer = await response.arrayBuffer()
    const contentType = response.headers.get('content-type') || 'image/jpeg'
    
    return new NextResponse(imageBuffer, {
      headers: {
        'Content-Type': contentType,
        'Cache-Control': 'public, max-age=31536000', // Cache for 1 year
        'Access-Control-Allow-Origin': '*', // Allow CORS
      },
    })
  } catch (error) {
    console.error('Error proxying image:', error)
    return new NextResponse('Error loading image', { status: 500 })
  }
}