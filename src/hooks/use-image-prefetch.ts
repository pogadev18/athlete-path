'use client'

import { useCallback, useRef } from 'react'

interface PrefetchOptions {
  priority?: boolean
  timeout?: number
}

/**
 * Hook for prefetching images to improve loading performance
 * Preloads images when hovering over elements to provide instant loading
 */
const useImagePrefetch = (): {
  prefetchImage: (url: string, options?: PrefetchOptions) => void
  prefetchImages: (urls: string[], options?: PrefetchOptions) => void
  cancelPrefetch: (url: string) => void
  isPrefetched: (url: string) => boolean
} => {
  const prefetchedUrls = useRef(new Set<string>())
  const prefetchTimeouts = useRef(new Map<string, NodeJS.Timeout>())

  const prefetchImage = useCallback((url: string, options: PrefetchOptions = {}) => {
    const { priority = false, timeout = 100 } = options

    // Don't prefetch if already prefetched
    if (prefetchedUrls.current.has(url)) {
      return
    }

    // Clear any existing timeout for this URL
    const existingTimeout = prefetchTimeouts.current.get(url)
    if (existingTimeout) {
      clearTimeout(existingTimeout)
    }

    const prefetchFn = () => {
      // Create a new image element to trigger the prefetch
      const img = new Image()
      
      img.onload = () => {
        prefetchedUrls.current.add(url)
        prefetchTimeouts.current.delete(url)
      }
      
      img.onerror = () => {
        prefetchTimeouts.current.delete(url)
      }
      
      img.src = url
    }

    if (priority) {
      // Prefetch immediately for high priority images
      prefetchFn()
    } else {
      // Delay prefetch to avoid blocking user interactions
      const timeoutId = setTimeout(prefetchFn, timeout)
      prefetchTimeouts.current.set(url, timeoutId)
    }
  }, [])

  const prefetchImages = useCallback((urls: string[], options: PrefetchOptions = {}) => {
    urls.forEach((url) => prefetchImage(url, options))
  }, [prefetchImage])

  const cancelPrefetch = useCallback((url: string) => {
    const timeout = prefetchTimeouts.current.get(url)
    if (timeout) {
      clearTimeout(timeout)
      prefetchTimeouts.current.delete(url)
    }
  }, [])

  const isPrefetched = useCallback((url: string) => {
    return prefetchedUrls.current.has(url)
  }, [])

  return {
    prefetchImage,
    prefetchImages,
    cancelPrefetch,
    isPrefetched
  }
}

/**
 * Generate optimized image URL with size parameters for better caching
 */
const getOptimizedImageUrl = (baseUrl: string, width?: number, quality = 90): string => {
  const url = new URL(baseUrl)
  
  if (width) {
    url.searchParams.set('w', width.toString())
  }
  
  url.searchParams.set('q', quality.toString())
  
  return url.toString()
}

export { useImagePrefetch, getOptimizedImageUrl }

