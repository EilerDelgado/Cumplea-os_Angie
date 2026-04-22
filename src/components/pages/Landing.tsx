import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { ImagesSlider } from '@/components/ui/images-slider'
import LoginModal from '@/components/ui/login-modal'


const LANDING_IMAGES = [
  'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgtN5dsC3g_hTk3lJswVIQfy1ENSXgH6uG95dszin4InGcHxPtp-bsCJ-mYJQ3MMDfbp-rVnhrSgWg7sRfh_pKMyjrXh184OGjdAmylxCzVRKnObJTig7R95ZJ9FPBE8Th-6y-iitVvMzMaCWMuiEKyWkbOhL7DdmYj8vxSERONf6jkaTZGWCIYIgcYGPs/s320/IMG_20230824_175425.jpg',
  'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg-gUPvFnhXTQS7AKiFs_2F0cg3AMGV-skNsrhRyEKeKe2oTYgik2ekjhEV4x9cOY6t5euC4H2PxQ-zVzMMd_vrlHvRig4utXROyJ6Vx7qEJVF_fuNsVpyWOPPuftexm7tqkMLUJMFX4uYebgr2vRTwH-Y8BV7RDWvQJWWH35qkVvFgVT7C-8b4YrLQIIY/s320/IMG_20230824_180347.jpg',
  'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg7FZsnO0f7-i46xPahar-AxwgZXdO8wICSCPiyZu7lqkDHn9h2n4OogRosJowZJMGTZXDk7_KGwSj6_m8hRHABgWpbQPCISopbsJ799ezhgt9jAollklOGgZH7CMkxQYAd2ef2IX1E119vhMxDl9Cb_WiqcjCadj-Diq7ObUPk_VdVGo23Wl60gJuoVeo/w320-h239/IMG-20220614-WA0059.jpg',
]

interface LandingProps {
  onLogin: (name: string, email: string, password: string) => boolean
}

const Landing: React.FC<LandingProps> = ({ onLogin }) => {
  const [showLogin, setShowLogin] = useState(false)

  return (
    <div className="relative w-full h-screen">
      <ImagesSlider images={LANDING_IMAGES} className="h-screen">
        <motion.div
          initial={{ opacity: 0, y: -60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="z-50 flex flex-col justify-center items-center text-center px-4"
        >
          {/* Emoji animado */}
          <motion.div
            animate={{ scale: [1, 1.15, 1] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="text-6xl mb-4"
          >
            🌷
          </motion.div>

          {/* Título principal */}
          <h1 className="font-story text-6xl md:text-8xl text-white drop-shadow-2xl leading-tight mb-4">
            Feliz Cumple
            <br />
            <span style={{ color: '#A8DF8E' }}>Mi Preciosa</span>
          </h1>

          {/* Subtítulo */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="font-lora text-white/90 text-lg md:text-xl italic mb-10 max-w-md"
          >
            Una página especial para una persona especial 😍✨
          </motion.p>

          {/* Botón de acceso */}
          <motion.button
            onClick={() => setShowLogin(true)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="font-pacifico text-lg px-10 py-4 rounded-full text-white shadow-2xl"
            style={{
              background: 'linear-gradient(135deg, #A8DF8E, #FFAAB8)',
              boxShadow: '0 8px 32px rgba(168,223,142,0.4)',
            }}
          >
            💌 Ver mi sorpresa 📸
          </motion.button>

          {/* Decoración inferior */}
          <motion.p
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="mt-6 text-white/60 font-nunito text-sm"
          >
            Solo para ti 🌿
          </motion.p>
        </motion.div>
      </ImagesSlider>

      {/* Modal de login */}
      {showLogin && <LoginModal onLogin={onLogin} />}
    </div>
  )
}

export default Landing
