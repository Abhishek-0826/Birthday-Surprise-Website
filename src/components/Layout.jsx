
import { Link, useLocation } from 'react-router-dom'
import {
  Music2,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Heart
} from 'lucide-react'

import { useRef, useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

import { FloatingHearts } from './Decor'
import InteractiveMagic from './InteractiveMagic'

const pages = [
  { to: '/', label: 'Welcome' },
  { to: '/birthday', label: 'Birthday' },
  { to: '/memories', label: 'Memories' },
  { to: '/story', label: 'Love Story' },
  { to: '/letter', label: 'Letter' },
  { to: '/surprise', label: 'Surprise' }
]

export function Shell({ children }) {
  const location = useLocation()
  const audio = useRef(null)

  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(false)
  const [audioReady, setAudioReady] = useState(false)

  useEffect(() => {
    if (audio.current) {
      audio.current.muted = muted

      if (!playing) {
        audio.current.pause()
      }
    }
  }, [muted, playing])

  const toggle = async () => {
    if (!audio.current) return

    if (playing) {
      audio.current.pause()
      setPlaying(false)
    } else {
      try {
        await audio.current.play()
        setPlaying(true)
        setAudioReady(true)
      } catch {
        setAudioReady(false)
        setPlaying(false)
      }
    }
  }

  return (
    <div className="site-shell">

      {/* Background floating hearts */}
      <FloatingHearts />

      {/* Interactive animations on all pages */}
      <InteractiveMagic />

      {/* Background music */}
      <audio
        ref={audio}
        src="/music/background.mp3"
        loop
        onEnded={() => setPlaying(false)}
      />

      {/* Header */}
      <header className="topbar">

        <Link className="brand" to="/">
          <span className="brand-mark">♥</span>
          a little love note
        </Link>

        {/* Navigation */}
        <nav>
          {pages.map((p) => (
            <Link
              key={p.to}
              className={
                location.pathname === p.to ? 'active' : ''
              }
              to={p.to}
            >
              {p.label}
            </Link>
          ))}
        </nav>

        {/* Music controls */}
        <div className="music-controls">

          <Music2 size={15} />

          <button
            aria-label={playing ? 'Pause music' : 'Play music'}
            onClick={toggle}
          >
            {playing ? (
              <Pause size={15} />
            ) : (
              <Play size={15} />
            )}
          </button>

          <button
            aria-label={muted ? 'Unmute music' : 'Mute music'}
            onClick={() => setMuted(v => !v)}
          >
            {muted ? (
              <VolumeX size={15} />
            ) : (
              <Volume2 size={15} />
            )}
          </button>

        </div>
      </header>

      {/* Page content with transitions */}
      <main>
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            className="page-wrap"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35 }}
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="footer">

        <span>
          made with <Heart size={11} fill="currentColor" />
          just for you
        </span>

        <span>♡ forever & always ♡</span>

      </footer>

    </div>
  )
}

export function PageNav({ prev, next }) {
  return (
    <div className="page-nav">

      {prev ? (
        <Link className="btn btn-soft" to={prev.to}>
          ← {prev.label}
        </Link>
      ) : (
        <span />
      )}

      {next ? (
        <Link className="btn btn-primary" to={next.to}>
          {next.label} →
        </Link>
      ) : (
        <span />
      )}

    </div>
  )
}
