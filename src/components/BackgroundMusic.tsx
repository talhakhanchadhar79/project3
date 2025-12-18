import React, { useRef, useState, useEffect } from 'react'

type Props = {
  src?: string
}

export default function BackgroundMusic({
  src = 'song.mp4',
}: Props) {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const a = audioRef.current
    if (!a) return
    a.loop = true
    a.preload = 'auto'

    let resumeListener: ((e?: Event) => void) | null = null

    const tryPlay = async () => {
      try {
        await a.play()
        setPlaying(true)
      } catch (err) {
        setPlaying(false)
        resumeListener = async () => {
          try {
            await a.play()
            setPlaying(true)
          } catch (_) {}
        }
        document.addEventListener('click', resumeListener, { once: true })
      }
    }

    tryPlay()

    return () => {
      if (resumeListener) document.removeEventListener('click', resumeListener)
    }
  }, [])

  return (
    <div className="fixed bottom-4 right-4 bg-white/80 dark:bg-black/60 rounded-full p-2 shadow-lg z-50">
      <audio ref={audioRef} src={src} />
      <button
        onClick={() => setPlaying((v) => !v)}
        aria-label={playing ? 'Pause background music' : 'Play background music'}
        className="px-3 py-1 rounded text-sm"
      >
        {playing ? 'Pause Music' : 'Play Music'}
      </button>
    </div>
  )
}
