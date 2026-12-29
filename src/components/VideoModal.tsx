import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Play, X } from 'lucide-react'

export interface VideoItem {
  title: string
  category: string
  poster: string
  src: string
}

export function VideoModal({ items }: { items: VideoItem[] }) {
  const [active, setActive] = useState<VideoItem | null>(null)
  useEffect(() => {
    if (!active) return
    const close = (event: KeyboardEvent) => event.key === 'Escape' && setActive(null)
    window.addEventListener('keydown', close)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', close)
      document.body.style.overflow = ''
    }
  }, [active])
  return (
    <>
      <div className="video-grid">
        {items.map((item) => (
          <button className="video-card" key={item.title} onClick={() => setActive(item)}>
            <img src={item.poster} alt={`${item.title} video placeholder`} loading="lazy" />
            <span className="play"><Play fill="currentColor" /></span>
            <span className="video-label"><small>{item.category}</small><strong>{item.title}</strong></span>
          </button>
        ))}
      </div>
      <AnimatePresence>
        {active && (
          <motion.div className="video-modal" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} role="dialog" aria-modal="true">
            <button onClick={() => setActive(null)} aria-label="Close video"><X /></button>
            <video src={active.src} poster={active.poster} controls autoPlay playsInline />
            <p>Temporary video placeholder — replace with Sushmanth's original video file.</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
