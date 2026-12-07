
import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X, Camera } from 'lucide-react'
import { content } from '../data/content'
import { PageNav } from '../components/Layout'

export default function Memories() {
  const [selected, setSelected] = useState(null)

  return (
    <section className="content-page">
      <p className="eyebrow">little moments, big feelings</p>

      <h1>Our Beautiful Memories</h1>
      <p className="script-line">
        Every picture tells a little story
      </p>

      <div className="memory-grid">
        {content.memories.map((memory, index) => (
          <motion.button
            key={`${memory.title}-${index}`}
            whileHover={{ y: -6, scale: 1.02 }}
            className="polaroid"
            onClick={() => setSelected(memory)}
          >
            <img src={memory.image} alt={memory.title} />

            <b>{memory.title}</b>
            <small>{memory.date}</small>
            <p>{memory.caption}</p>

            <span className="photo-heart">♥</span>
          </motion.button>
        ))}
      </div>

      <p className="tiny-note">
        <Camera size={13} />
        Every picture holds a beautiful memory ♡
      </p>

      <PageNav
        prev={{ to: '/birthday', label: 'Birthday' }}
        next={{ to: '/story', label: 'Our love story' }}
      />

      <AnimatePresence>
        {selected && (
          <motion.div
            className="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <button
              className="close-lightbox"
              onClick={() => setSelected(null)}
              aria-label="Close preview"
            >
              <X />
            </button>

            <motion.div
              className="lightbox-card"
              initial={{ scale: 0.85 }}
              animate={{ scale: 1 }}
              onClick={(e) => e.stopPropagation()}
            >
              <img src={selected.image} alt={selected.title} />
              <h2>{selected.title}</h2>
              <p>{selected.caption}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
