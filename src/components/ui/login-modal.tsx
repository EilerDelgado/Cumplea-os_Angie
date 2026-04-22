import React, { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Eye, EyeOff, Mail, Lock, User, Heart } from 'lucide-react'

const VIDEO_URL = 'https://videos.pexels.com/video-files/7857027/7857027-uhd_1440_2560_24fps.mp4'

// ── Sub-componentes ──────────────────────────────────────────────────────────

interface FormInputProps {
  icon: React.ReactNode
  type: string
  placeholder: string
  value: string
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  required?: boolean
  children?: React.ReactNode
}

const FormInput: React.FC<FormInputProps> = ({ icon, type, placeholder, value, onChange, required, children }) => (
  <div className="relative">
    <div className="absolute left-3 top-1/2 -translate-y-1/2 z-10">{icon}</div>
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      required={required}
      className="w-full pl-10 pr-10 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:border-[#A8DF8E]/70 focus:bg-white/15 transition-all duration-200 backdrop-blur-sm font-nunito"
    />
    {children}
  </div>
)

const VideoBackground: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null)
  useEffect(() => {
    videoRef.current?.play().catch(() => {})
  }, [])
  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden">
      <div className="absolute inset-0 bg-black/45 z-10" />
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover"
        autoPlay loop muted playsInline
      >
        <source src={VIDEO_URL} type="video/mp4" />
      </video>
    </div>
  )
}

// ── Componente principal ─────────────────────────────────────────────────────

interface LoginModalProps {
  onLogin: (name: string, email: string, password: string) => boolean
}

const LoginModal: React.FC<LoginModalProps> = ({ onLogin }) => {
  const [name, setName]                 = useState('')
  const [email, setEmail]               = useState('')
  const [password, setPassword]         = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError]               = useState('')
  const [isLoading, setIsLoading]       = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)
    await new Promise((r) => setTimeout(r, 900))
    const success = onLogin(name, email, password)
    if (!success) setError('Contraseña incorrecta 💔 Inténtalo de nuevo')
    setIsLoading(false)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
      <VideoBackground />

      <AnimatePresence>
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ type: 'spring', stiffness: 180, damping: 22 }}
          className="relative z-20 w-full max-w-md"
        >
          <div className="rounded-2xl backdrop-blur-md bg-black/40 border border-white/15 shadow-2xl overflow-hidden">

            {/* Header */}
            <div className="pt-10 pb-6 px-8 text-center">
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="text-5xl mb-4"
              >
                🌷
              </motion.div>

              <h2 className="relative inline-block mb-2">
                <span className="absolute -inset-2 bg-gradient-to-r from-[#A8DF8E]/25 via-[#FFAAB8]/25 to-[#A8DF8E]/25 blur-xl rounded-full animate-pulse" />
                <span className="relative font-pacifico text-3xl text-white drop-shadow-lg">
                  Feliz Cumple
                </span>
              </h2>

              <p className="font-nunito text-white/70 text-sm flex flex-col items-center gap-1 mt-2">
                <span className="italic">Tu sorpresa te espera</span>
                <span className="text-white/40 text-xs animate-pulse">Ingresa para descubrirla</span>
                <div className="flex gap-2 mt-1 text-base">
                  <span className="animate-pulse">🌿</span>
                  <span className="animate-bounce">2️⃣4️⃣</span>
                  <span className="animate-pulse">💌</span>
                </div>
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="px-8 pb-8 space-y-4">

              <FormInput
                icon={<User className="text-[#A8DF8E]" size={17} />}
                type="text"
                placeholder="Tu nombre"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />

              <FormInput
                icon={<Mail className="text-[#FFAAB8]" size={17} />}
                type="email"
                placeholder="Tu email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              <FormInput
                icon={<Lock className="text-[#FFD8DF]" size={17} />}
                type={showPassword ? 'text' : 'password'}
                placeholder="Contraseña secreta"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              >
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-white/50 hover:text-white transition-colors"
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </FormInput>

              <AnimatePresence>
                {error && (
                  <motion.p
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="text-[#FFAAB8] font-nunito text-sm text-center"
                  >
                    {error}
                  </motion.p>
                )}
              </AnimatePresence>

              <motion.button
                type="submit"
                disabled={isLoading}
                whileHover={{ scale: 1.02, translateY: -2 }}
                whileTap={{ scale: 0.97 }}
                className="w-full py-3 rounded-xl font-pacifico text-white text-lg shadow-lg disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                style={{
                  background: 'linear-gradient(135deg, #A8DF8E, #FFAAB8)',
                  boxShadow: '0 4px 24px rgba(168,223,142,0.3)',
                }}
              >
                {isLoading ? (
                  <motion.span animate={{ opacity: [1, 0.4, 1] }} transition={{ repeat: Infinity, duration: 1 }}>
                    Entrando...
                  </motion.span>
                ) : (
                  <>
                    <Heart size={17} fill="white" />
                    Entrar
                  </>
                )}
              </motion.button>

            </form>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

export default LoginModal
