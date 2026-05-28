'use client'

import { startTransition, useEffect, useRef, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Pause, Play } from 'lucide-react'

type UnreleasedTrackPlayerProps = {
  trackId: string
  /** Shown above controls */
  label: string
}

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00'
  const m = Math.floor(seconds / 60)
  const s = Math.floor(seconds % 60)
  return `${m}:${s.toString().padStart(2, '0')}`
}

export function UnreleasedTrackPlayer({
  trackId,
  label,
}: UnreleasedTrackPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [playing, setPlaying] = useState(false)
  const [duration, setDuration] = useState(0)
  const [currentTime, setCurrentTime] = useState(0)
  const [volume, setVolume] = useState(1)
  const [loadError, setLoadError] = useState<string | null>(null)

  const src = `/api/unreleased/audio/${encodeURIComponent(trackId)}`

  useEffect(() => {
    startTransition(() => {
      setLoadError(null)
      setPlaying(false)
      setCurrentTime(0)
      setDuration(0)
    })
    const el = audioRef.current
    if (!el) return

    const onPlay = () => setPlaying(true)
    const onPause = () => setPlaying(false)
    const onTimeUpdate = () => setCurrentTime(el.currentTime)
    const onLoadedMeta = () => {
      const d = el.duration
      setDuration(Number.isFinite(d) ? d : 0)
    }
    const onEnded = () => setPlaying(false)
    const onError = () => {
      setLoadError(
        'Could not load this track (file missing on server, or unlock session expired).'
      )
      setPlaying(false)
    }

    el.addEventListener('play', onPlay)
    el.addEventListener('pause', onPause)
    el.addEventListener('timeupdate', onTimeUpdate)
    el.addEventListener('loadedmetadata', onLoadedMeta)
    el.addEventListener('ended', onEnded)
    el.addEventListener('error', onError)

    el.load()

    return () => {
      el.removeEventListener('play', onPlay)
      el.removeEventListener('pause', onPause)
      el.removeEventListener('timeupdate', onTimeUpdate)
      el.removeEventListener('loadedmetadata', onLoadedMeta)
      el.removeEventListener('ended', onEnded)
      el.removeEventListener('error', onError)
    }
  }, [src])

  useEffect(() => {
    const el = audioRef.current
    if (el) el.volume = volume
  }, [volume])

  const togglePlayback = () => {
    const el = audioRef.current
    if (!el || loadError) return
    if (playing) el.pause()
    else void el.play().catch(() => setLoadError('Playback was blocked or failed.'))
  }

  const seekTo = (value: number) => {
    const el = audioRef.current
    if (!el || !Number.isFinite(duration) || duration <= 0) return
    el.currentTime = value
    setCurrentTime(value)
  }

  const durationForUi = Number.isFinite(duration) && duration > 0 ? duration : 0

  return (
    <div className="rounded-lg border border-white/15 bg-black/35 backdrop-blur-sm p-4 space-y-3">
      <audio ref={audioRef} src={src} preload="metadata" className="hidden" />
      <p className="text-sm font-medium text-foreground leading-snug">{label}</p>
      {loadError ? (
        <p className="text-sm text-destructive" role="alert">
          {loadError}
        </p>
      ) : null}
      <div className="flex flex-wrap items-center gap-3">
        <Button
          type="button"
          size="icon"
          variant="secondary"
          className="shrink-0 bg-white/10 border border-white/20 hover:bg-white/20"
          onClick={togglePlayback}
          disabled={!!loadError}
          aria-label={playing ? 'Pause' : 'Play'}
        >
          {playing ? (
            <Pause className="h-5 w-5" />
          ) : (
            <Play className="h-5 w-5" />
          )}
        </Button>
        <div className="flex flex-1 min-w-[200px] flex-col gap-1">
          <input
            type="range"
            min={0}
            max={durationForUi || 1}
            step={0.01}
            value={Math.min(currentTime, durationForUi || 1)}
            onChange={(e) => seekTo(Number(e.target.value))}
            disabled={!!loadError || durationForUi <= 0}
            className="w-full accent-primary h-2"
            aria-label="Seek"
          />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(durationForUi)}</span>
          </div>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <span className="text-xs text-muted-foreground w-14">Volume</span>
        <input
          type="range"
          min={0}
          max={1}
          step={0.01}
          value={volume}
          onChange={(e) => setVolume(Number(e.target.value))}
          className="flex-1 accent-primary h-2"
          aria-label="Volume"
        />
      </div>
    </div>
  )
}
