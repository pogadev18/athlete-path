import { NextResponse } from 'next/server'

export async function streamImageFromUrl(url: string) {
  console.log('Attempting to fetch from URL:', url)
  
  let fetchResponse: Response
  try {
    fetchResponse = await fetch(url)
    console.log('Fetch response status:', fetchResponse.status)
    console.log('Fetch response headers:', Object.fromEntries(fetchResponse.headers.entries()))

    if (!fetchResponse.ok) {
      console.log('Fetch failed with status:', fetchResponse.status)
      const errorText = await fetchResponse.text()
      console.log('Error response body:', errorText)
      return NextResponse.json({ error: 'File not found', details: errorText, status: fetchResponse.status }, { status: 404 })
    }
  } catch (error) {
    console.error('Fetch error:', error)
    return NextResponse.json({ error: 'Fetch failed', details: error }, { status: 500 })
  }

  const file = fetchResponse.body

  if (!file) {
    return NextResponse.json({ error: 'File not found' }, { status: 404 })
  }

  const contentType = fetchResponse.headers.get('content-type') || 'image/*'
  const contentLength = Number(fetchResponse.headers.get('content-length')) || 0

  const stream = new ReadableStream({
    start(controller) {
      const reader = file.getReader()
      const pump = () => {
        reader.read().then(({ done, value }) => {
          if (done) {
            controller.close()
            return
          }
          controller.enqueue(value)
          pump()
        })
      }
      pump()
    }
  })

  return new Response(stream, {
    headers: {
      'Content-Type': contentType,
      'Content-Length': String(contentLength),
      'Cache-Control': 'public, max-age=31536000, immutable'
    }
  })
}
