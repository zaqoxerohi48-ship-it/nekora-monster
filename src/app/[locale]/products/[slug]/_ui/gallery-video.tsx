'use client'

import { useEffect, useRef } from 'react'
import { useCarousel } from '@/shared/ui/carousel'

export function GalleryVideo({ src, poster, label }: { src: string; poster?: string; label: string }) {
  const video = useRef<HTMLVideoElement>(null)
  const { api } = useCarousel()

  useEffect(() => {
    if (!api) return
    const pause = () => video.current?.pause()
    api.on('select', pause)
    return () => {
      api.off('select', pause)
    }
  }, [api])

  return (
    <video
      ref={video}
      src={src}
      poster={poster}
      aria-label={label}
      controls
      muted
      playsInline
      preload="none"
      className="aspect-square w-full rounded-lg bg-muted object-contain"
    />
  )
}
