import { useEffect, useState } from 'react'
import { getMedia } from './storage'

export function useMediaUrl(id: string | undefined, publicPath?: string) {
  const [url, setUrl] = useState<string | null>(null)
  const [missing, setMissing] = useState(false)

  useEffect(() => {
    if (!id && !publicPath) return
    let cancelled = false
    let objectUrl: string | null = null
    setMissing(false)
    setUrl(null)
    if (publicPath) {
      setUrl(publicPath)
      return
    }
    if (!id) {
      setMissing(true)
      return
    }
    getMedia(id)
      .then((blob) => {
        if (cancelled) return
        if (!blob) {
          setMissing(true)
          return
        }
        objectUrl = URL.createObjectURL(blob)
        setUrl(objectUrl)
      })
      .catch(() => {
        if (!cancelled) setMissing(true)
      })
    return () => {
      cancelled = true
      if (objectUrl) URL.revokeObjectURL(objectUrl)
    }
  }, [id, publicPath])

  return { url, missing }
}
