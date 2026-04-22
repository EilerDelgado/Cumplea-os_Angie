"use client"

import React, { useState, useRef, useEffect, useCallback } from "react"
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion"
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react"
import { cn } from "@/lib/utils"

// ─── Types ────────────────────────────────────────────────────────────────────

export type ImageItem = {
  id: number | string
  title: string
  desc: string
  url: string
  span: string
}

interface BentoGalleryProps {
  imageItems: ImageItem[]
  title: string
  description: string
}

// ─── Bento layout pattern: 24 items con jerarquía visual clara ───────────────
// El span se aplica desde el Dashboard, pero el layout se define en la grid.

// ─── ImageModal ───────────────────────────────────────────────────────────────

interface ModalProps {
  item: ImageItem
  items: ImageItem[]
  onClose: () => void
  onNavigate: (item: ImageItem) => void
}

const ImageModal: React.FC<ModalProps> = ({ item, items, onClose, onNavigate }) => {
  const currentIndex = items.findIndex((i) => i.id === item.id)

  const prev = useCallback(() => {
    const idx = (currentIndex - 1 + items.length) % items.length
    onNavigate(items[idx])
  }, [currentIndex, items, onNavigate])

  const next = useCallback(() => {
    const idx = (currentIndex + 1) % items.length
    onNavigate(items[idx])
  }, [currentIndex, items, onNavigate])

  // Keyboard navigation
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
      if (e.key === "ArrowLeft") prev()
      if (e.key === "ArrowRight") next()
    }
    window.addEventListener("keydown", handleKey)
    return () => window.removeEventListener("keydown", handleKey)
  }, [prev, next, onClose])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-50 flex items-center justify-center"
      style={{ background: "rgba(0,0,0,0.88)", backdropFilter: "blur(12px)" }}
      onClick={onClose}
    >
      {/* Imagen principal */}
      <AnimatePresence mode="wait">
        <motion.div
          key={item.id}
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.94 }}
          transition={{ type: "spring", stiffness: 400, damping: 30 }}
          className="relative max-w-4xl w-full mx-4"
          onClick={(e) => e.stopPropagation()}
        >
          <img
            src={item.url}
            alt={item.title}
            className="w-full max-h-[80vh] object-contain rounded-2xl shadow-2xl"
          />

          {/* Caption */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="mt-4 text-center"
          >
            <p className="font-story text-2xl text-white">{item.title}</p>
            <p className="font-nunito text-white/60 text-sm mt-1">{item.desc}</p>
          </motion.div>
        </motion.div>
      </AnimatePresence>

      {/* Navegación */}
      <button
        onClick={(e) => { e.stopPropagation(); prev() }}
        className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-sm transition-all hover:scale-110"
        aria-label="Anterior"
      >
        <ChevronLeft size={22} />
      </button>
      <button
        onClick={(e) => { e.stopPropagation(); next() }}
        className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-sm transition-all hover:scale-110"
        aria-label="Siguiente"
      >
        <ChevronRight size={22} />
      </button>

      {/* Cerrar */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 p-2.5 rounded-full bg-white/10 hover:bg-white/25 text-white backdrop-blur-sm transition-all hover:scale-110"
        aria-label="Cerrar"
      >
        <X size={20} />
      </button>

      {/* Indicador de posición */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-1.5">
        {items.map((_, idx) => (
          <button
            key={idx}
            onClick={(e) => { e.stopPropagation(); onNavigate(items[idx]) }}
            className={cn(
              "rounded-full transition-all duration-300",
              idx === currentIndex
                ? "w-6 h-2 bg-[#A8DF8E]"
                : "w-2 h-2 bg-white/30 hover:bg-white/60"
            )}
          />
        ))}
      </div>
    </motion.div>
  )
}

// ─── BentoCard ────────────────────────────────────────────────────────────────

interface CardProps {
  item: ImageItem
  index: number
  onClick: () => void
}

const BentoCard: React.FC<CardProps> = ({ item, index, onClick }) => (
  <motion.div
    initial={{ opacity: 0, y: 24, scale: 0.96 }}
    whileInView={{ opacity: 1, y: 0, scale: 1 }}
    viewport={{ once: true, margin: "-40px" }}
    transition={{
      type: "spring",
      stiffness: 120,
      damping: 18,
      delay: (index % 8) * 0.06,
    }}
    whileHover={{ scale: 1.02, zIndex: 10 }}
    className={cn(
      "group relative overflow-hidden rounded-2xl cursor-pointer",
      "border border-[#A8DF8E]/20 shadow-sm hover:shadow-xl",
      "transition-shadow duration-300",
      item.span,
    )}
    onClick={onClick}
    tabIndex={0}
    onKeyDown={(e) => e.key === "Enter" && onClick()}
    aria-label={`Ver ${item.title}`}
    role="button"
  >
    {/* Imagen */}
    <img
      src={item.url}
      alt={item.title}
      loading="lazy"
      decoding="async"
      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
      style={{ transform: 'scale(1)', transition: 'transform 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94)' }}
      onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.08)')}
      onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
    />

    {/* Overlay degradado — solo visible en hover */}
    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />

    {/* Zoom hint — esquina superior derecha */}
    <div className="absolute top-3 right-3 p-1.5 rounded-full bg-white/20 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-1 group-hover:translate-y-0">
      <ZoomIn size={14} className="text-white" />
    </div>

    {/* Caption inferior */}
    <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-400">
      <p className="font-story text-lg text-white leading-tight">{item.title}</p>
      {item.desc && item.desc !== "❤️" && (
        <p className="font-nunito text-white/70 text-xs mt-0.5">{item.desc}</p>
      )}
    </div>

    {/* Número de foto — siempre visible, sutil */}
    <div className="absolute top-3 left-3 px-2 py-0.5 rounded-full bg-black/20 backdrop-blur-sm">
      <span className="font-nunito text-white/70 text-xs">{typeof item.id === 'number' ? `#${item.id}` : item.id}</span>
    </div>
  </motion.div>
)

// ─── BentoGallery principal ────────────────────────────────────────────────────

const BentoGallery: React.FC<BentoGalleryProps> = ({ imageItems, title, description }) => {
  const [selectedItem, setSelectedItem] = useState<ImageItem | null>(null)
  const headerRef = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll({
    target: headerRef,
    offset: ["start end", "center start"],
  })
  const headerOpacity = useTransform(scrollYProgress, [0, 0.5], [0, 1])
  const headerY      = useTransform(scrollYProgress, [0, 0.5], [20, 0])

  return (
    <section className="w-full py-12 px-4 md:px-8" style={{ background: '#F0FFDF' }}>

      {/* Header */}
      <motion.div
        ref={headerRef}
        style={{ opacity: headerOpacity, y: headerY }}
        className="text-center mb-10"
      >
        <h2 className="font-story text-5xl md:text-6xl text-[#A8DF8E] drop-shadow-sm">
          {title}
        </h2>
        <p className="font-nunito text-gray-400 mt-3 text-base max-w-lg mx-auto">
          {description}
        </p>
      </motion.div>

      {/* Bento Grid — layout asimétrico con jerarquía visual */}
      <div
        className="grid gap-3"
        style={{
          gridTemplateColumns: 'repeat(4, 1fr)',
          gridAutoRows: '180px',
        }}
      >
        {imageItems.map((item, index) => (
          <BentoCard
            key={item.id}
            item={item}
            index={index}
            onClick={() => setSelectedItem(item)}
          />
        ))}
      </div>

      {/* Modal con navegación */}
      <AnimatePresence>
        {selectedItem && (
          <ImageModal
            item={selectedItem}
            items={imageItems}
            onClose={() => setSelectedItem(null)}
            onNavigate={setSelectedItem}
          />
        )}
      </AnimatePresence>
    </section>
  )
}

export default BentoGallery
