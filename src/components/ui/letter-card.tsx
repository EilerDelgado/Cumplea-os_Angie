import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

// ─── Tipos ────────────────────────────────────────────────────────────────────

interface Heart {
  id: number
  x: number      // % dentro de la carta
  delay: number  // segundos
  duration: number
  size: number   // px
}

// ─── Componente corazón individual ───────────────────────────────────────────

const FloatingHeart: React.FC<{ heart: Heart; onDone: (id: number) => void }> = ({
  heart,
  onDone,
}) => (
  <motion.div
    key={heart.id}
    initial={{ y: 0, opacity: 1, scale: 0.8 }}
    animate={{ y: -260, opacity: 0, scale: 1.2 }}
    transition={{
      duration: heart.duration,
      delay:    heart.delay,
      ease:     'easeOut',
    }}
    onAnimationComplete={() => onDone(heart.id)}
    style={{
      position:  'absolute',
      left:      `${heart.x}%`,
      bottom:    '-10px',
      fontSize:  `${heart.size}px`,
      zIndex:    10,
      pointerEvents: 'none',
    }}
  >
    ❤️
  </motion.div>
)

// ─── Carta ────────────────────────────────────────────────────────────────────

const LetterCard: React.FC = () => {
  const [revealed, setRevealed] = useState(false)
  const [hearts, setHearts] = useState<Heart[]>([])
  const counter = useRef(0)

  // Inicia corazones al montar
  useEffect(() => {
    const initial: Heart[] = Array.from({ length: 5 }, (_, i) => ({
      id:       counter.current++,
      x:        15 + Math.random() * 70,
      delay:    i * 0.7,
      duration: 2.5 + Math.random() * 1.5,
      size:     14 + Math.floor(Math.random() * 12),
    }))
    setHearts(initial)

    const interval = setInterval(() => {
      setHearts((prev) => {
        const next: Heart = {
          id:       counter.current++,
          x:        10 + Math.random() * 80,
          delay:    0,
          duration: 2.2 + Math.random() * 1.8,
          size:     12 + Math.floor(Math.random() * 14),
        }
        return [...prev.slice(-8), next]
      })
    }, 800)

    return () => clearInterval(interval)
  }, [])

  const removeHeart = (id: number) =>
    setHearts((prev) => prev.filter((h) => h.id !== id))

  return (
    <section
      className="w-full min-h-screen flex flex-col items-center justify-center py-16 px-4"
      style={{
        background: 'linear-gradient(160deg, #FFD8DF 0%, #FFAAB8 45%, #FFD8DF 100%)',
      }}
    >
      {/* Título */}
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="font-story text-5xl md:text-6xl text-white drop-shadow-lg mb-10 text-center"
      >
        Una carta para ti Preciosa 💌
      </motion.h2>

      {/* Tarjeta */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 120, damping: 18, delay: 0.2 }}
        className="relative w-full max-w-sm overflow-hidden rounded-2xl"
        style={{
          background:   '#ff8fa3',
          border:       '8px solid white',
          boxShadow:    '0 0 60px rgba(0,0,0,0.25)',
          minHeight:    '280px',
        }}
      >
        {/* Nubes — fila 1 */}
        <div
          className="absolute w-full"
          style={{ top: '55%', zIndex: 3 }}
        >
          {[0, 18, 42, 62, 80].map((left, i) => (
            <div
              key={i}
              className="absolute rounded-full"
              style={{
                width:           '70px',
                height:          '70px',
                background:      '#ffb3c1',
                left:            `${left}%`,
                top:             `${i % 2 === 0 ? 0 : 8}px`,
                transform:       'translateX(-10px)',
              }}
            />
          ))}
        </div>

        {/* Nubes — fila 2 */}
        <div
          className="absolute w-full"
          style={{ top: '68%', zIndex: 4 }}
        >
          {[0, 20, 44, 64, 84].map((left, i) => (
            <div
              key={i}
              className="absolute rounded-full"
              style={{
                width:       '80px',
                height:      '80px',
                background:  '#ffccd5',
                left:        `${left}%`,
                top:         `${i % 2 === 0 ? 4 : 0}px`,
                transform:   'translateX(-12px)',
              }}
            />
          ))}
        </div>

        {/* Nubes — fila 3 (blanca, encima de todo) */}
        <div
          className="absolute w-full"
          style={{ top: '78%', zIndex: 5 }}
        >
          {[0, 18, 38, 58, 76, 94].map((left, i) => (
            <div
              key={i}
              className="absolute rounded-full"
              style={{
                width:      '75px',
                height:     '75px',
                background: '#fff0f3',
                left:       `${left}%`,
                top:        `${i % 2 === 0 ? 0 : 6}px`,
                transform:  'translateX(-8px)',
              }}
            />
          ))}
        </div>

        {/* Corazones flotantes */}
        <div className="absolute inset-0 overflow-hidden" style={{ zIndex: 6 }}>
          {hearts.map((h) => (
            <FloatingHeart key={h.id} heart={h} onDone={removeHeart} />
          ))}
        </div>

        {/* Texto principal — click/tap para revelar mensaje */}
        <AnimatePresence mode="wait">
          {!revealed ? (
            <motion.button
              key="initial"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              onClick={() => setRevealed(true)}
              className="absolute inset-x-0 text-center px-4 cursor-pointer"
              style={{
                top:        '28%',
                zIndex:     7,
                color:      '#800f2f',
                fontFamily: "'Pacifico', cursive",
                fontSize:   'clamp(18px, 5vw, 26px)',
                lineHeight: '1.3',
                background: 'none',
                border:     'none',
              }}
            >
              Te Amo Angie
              <br />
              FELIZ CUMPLEAÑOS PRECIOSA
              <br />
              <span
                className="font-nunito italic"
                style={{ fontSize: 'clamp(10px, 3vw, 13px)', color: '#c9184a', display: 'block', marginTop: '8px' }}
              >
                  Toca para leer el mensaje
              </span>
            </motion.button>
          ) : (
            <motion.div
              key="revealed"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="absolute inset-x-0 px-5 text-center"
              style={{
                top:        '8%',
                zIndex:     7,
                color:      '#800f2f',
                fontFamily: "'Pacifico', cursive",
                fontSize:   'clamp(11px, 3vw, 14px)',
                lineHeight: '1.6',
              }}
            >
              Quiero desearte un Feliz Cumpleaños,
              Que Dios te bendiga y te proteja siempre,
              que te permita realizar todos tus sueños y 
              compartir con las personas que mas amas.Conmigo siempre puedes contar.
              <br /><br />
              Felices 24 años mi Amor 💖.
              <br />
              Te Amo Mi Preciosa 🌷
              <br />
              <button
                onClick={() => setRevealed(false)}
                className="font-nunito italic mt-3 inline-block"
                style={{ fontSize: '11px', color: '#c9184a', background: 'none', border: 'none', cursor: 'pointer' }}
              >
                ← volver
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Subtítulo */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="mt-8 font-pacifico text-center"
        style={{ color: '#800f2f', fontSize: 'clamp(14px, 4vw, 18px)' }}
      >
        — yo sé que tú me amas y yo te amo —
      </motion.p>
    </section>
  )
}

export default LetterCard
