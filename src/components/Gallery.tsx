import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Camera, ChevronLeft, ChevronRight, Expand, X } from 'lucide-react'
import { categories, gallery, type GalleryCategory, type GalleryImage } from '../data/gallery'

export function Gallery() {
  const [filter, setFilter] = useState<'All' | GalleryCategory>('All')
  const [selected, setSelected] = useState<GalleryImage | null>(null)
  const visible = filter === 'All' ? gallery : gallery.filter((item) => item.category === filter)
  const selectedIndex = selected ? visible.findIndex((item) => item.id === selected.id) : -1
  const move = (direction: number) => {
    if (!selected || visible.length === 0) return
    const next = (selectedIndex + direction + visible.length) % visible.length
    setSelected(visible[next])
  }
  useEffect(() => {
    if (!selected) return
    const key = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelected(null)
      if (event.key === 'ArrowLeft') move(-1)
      if (event.key === 'ArrowRight') move(1)
    }
    window.addEventListener('keydown', key)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', key)
      document.body.style.overflow = ''
    }
  }, [selected, selectedIndex, visible])
  if (gallery.length === 0) {
    return (
      <div className="gallery-empty">
        <Camera />
        <h3>ORIGINAL PHOTOGRAPHY AREA</h3>
        <p>Gallery content is ready. Add Sushmanth's original photographs to src/data/gallery.ts and public/images.</p>
      </div>
    )
  }
  return (
    <>
      <div className="filter-row" aria-label="Portfolio filters">
        {categories.map((category) => (
          <button key={category} className={filter === category ? 'filter-active' : ''} onClick={() => setFilter(category)}>
            {category}
          </button>
        ))}
      </div>
      <motion.div layout className="masonry">
        <AnimatePresence mode="popLayout">
          {visible.map((item, index) => (
            <motion.button
              layout
              key={item.id}
              className={`gallery-card gallery-card-${(index % 4) + 1}`}
              onClick={() => setSelected(item)}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: .96 }}
              transition={{ duration: .45 }}
              aria-label={`Open ${item.title}`}
            >
              <img src={item.src} alt={item.alt} loading="lazy" decoding="async" />
              <span className="gallery-overlay"><small>{item.category}</small><strong>{item.title}</strong><Expand size={18} /></span>
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>
      <AnimatePresence>
        {selected && (
          <motion.div className="lightbox" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} role="dialog" aria-modal="true" aria-label="Image lightbox">
            <button className="lightbox-close" onClick={() => setSelected(null)} aria-label="Close"><X /></button>
            <button className="lightbox-nav lightbox-prev" onClick={() => move(-1)} aria-label="Previous image"><ChevronLeft /></button>
            <motion.figure key={selected.id} initial={{ opacity: 0, scale: .96 }} animate={{ opacity: 1, scale: 1 }}>
              <img src={selected.src} alt={selected.alt} />
              <figcaption><small>{selected.category}</small><strong>{selected.title}</strong><span>{selected.description}</span></figcaption>
            </motion.figure>
            <button className="lightbox-nav lightbox-next" onClick={() => move(1)} aria-label="Next image"><ChevronRight /></button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
