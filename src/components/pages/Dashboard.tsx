import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { LogOut, Camera, Mail } from 'lucide-react'
import BentoGallery, { ImageItem } from '@/components/ui/bento-gallery'
import LetterCard from '@/components/ui/letter-card'

interface DashboardProps {
  userName: string
  onLogout: () => void
}

// ─── Patrón Bento para 24 fotos ───────────────────────────────────────────────
// Jerarquía: hero (2x2) → wide (2x1) → tall (1x2) → normal (1x1)
// Se repite cada 8 items para consistencia visual
const BENTO_SPANS = [
  // Bloque 1 (items 1-8)
  'col-span-2 row-span-2', // 1 — Hero
  'col-span-1 row-span-1', // 2
  'col-span-1 row-span-1', // 3
  'col-span-1 row-span-2', // 4 — Tall
  'col-span-2 row-span-1', // 5 — Wide
  'col-span-1 row-span-1', // 6
  'col-span-1 row-span-1', // 7
  'col-span-1 row-span-1', // 8
  // Bloque 2 (items 9-16)
  'col-span-1 row-span-2', // 9  — Tall
  'col-span-2 row-span-1', // 10 — Wide
  'col-span-1 row-span-1', // 11
  'col-span-2 row-span-2', // 12 — Hero
  'col-span-1 row-span-1', // 13
  'col-span-1 row-span-1', // 14
  'col-span-1 row-span-1', // 15
  'col-span-1 row-span-1', // 16
  // Bloque 3 (items 17-24)
  'col-span-1 row-span-1', // 17
  'col-span-2 row-span-1', // 18 — Wide
  'col-span-1 row-span-1', // 19
  'col-span-1 row-span-2', // 20 — Tall
  'col-span-2 row-span-2', // 21 — Hero
  'col-span-1 row-span-1', // 22
  'col-span-1 row-span-1', // 23
  'col-span-1 row-span-1', // 24
]

// ─── 24 FOTOS ─────────────────────────────────────────────────────────────────
const PHOTO_ITEMS: ImageItem[] = [
  { id: 1,  title: 'Comuna 13',   desc: '', url: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEib3YdHzPfB9vk7u0vxGE34D-Fhf9T6rGfA2ytx_ct6BmQPhmKQuIGVcDGuZn_Rf4z1G-jLhIoiK0Rg7Is2mhq3zAovjtgwLJu5lDK2PoGvVVZ23U6e1MkuWCQ2knfaVTItqA19UDfDnmo1P4Mqi4nJjoMT42_KaocQTrdAQuXrt82dcBdHVaZepEfKZB0/s1600/IMG_20240107_163710.jpg',  span: BENTO_SPANS[0]  },
  { id: 2,  title: 'Ocaña', desc: '', url: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiUMLLJoE_CynAVKNmv0P81A1CO8M5euCr9mCjFgMYFEqPQt7J5eOC97tCiHzK4aM2myGiDWWn9SDHLHZjb6_lSkv5PbI2LC5VjQkGCbEZc4Nx-5e4x4tEa_rbHBusLKmZcyoqUWoPT1yxnveFvQ0kKBlbD9_M39GrC4K8X3y4qD-tqtTy2e7K7qespZKk/s320/IMG-20250320-WA0040.jpg',  span: BENTO_SPANS[1]  },
  { id: 3,  title: 'Cisneros',    desc: '', url: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgs9CKCNDQi-Etyqi9a7fqwMs_PPIbwy1S3G3oiHfQjwWauZcZX17ot-5tZW-PoLROAaLrYUQ08N_yvS2gCtYS01FXriWAsWw8abwLEQXTOM5uj8UQl4qoHv_khgZ2lqrJjopUtVVIXCF4Bwu789OtMZgW-GnnZDsNlOvYWHYUmIORcgCNLOdm_HYJJDkA/s1600/20260215_154630.jpg',  span: BENTO_SPANS[2]  },
  { id: 4,  title: 'Parque San Fracisco',   desc: '', url: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgPV3utCorLDJNLRt7DkTWx647gMD0opbo5phuVYWvU73vI2tCx8jsTvX8TcA6lPQ4OIJwZJF33kiEg1_TPEccRCbU1aCLICh48HuP8o1fL6qu3ws7YkE8RyzKBkZ8q7XXCoQh7eOouU7RRDUZZM0UKBzcAOPYaHzQxojo87f61qDdocuZn57qbCw6mwlk/s1600/1726196221544.jpg',  span: BENTO_SPANS[3]  },
  { id: 5,  title: 'Playa de Bélen',   desc: '', url: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjxQMR74a570YxLDbEELSUuRiPT4kI_pcTd5dyvh3iIN-Nh13rwIYjexZNKbydNdabAfJfed8mxX-r0FJaT_5JYsu_xM93s0hYFxYhYb8Om_XTX4AWnYD2JH4to-XD8xrjJn3U5qCffAjW2aaeP_e2WGoHU-gyBAe2wsKszYNj_l6mUz6VOn7IFs5WONV8/s1600/IMG_20241229_163227.jpg',  span: BENTO_SPANS[4]  },
  { id: 6,  title: 'Los Pinos',   desc: '', url: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEh5R5iROCDGIggP5mvE-Jfewr37jTqoQ1mEdaCnGBYyKwTSyzduJGaxPwdo-LOMKx-SGu932nIY88xTOu-vK6IlYgG3R1VBUCx-BpqlKYSM-EEhHhnZbFUfJ8UIgsgZup9qDvDBXU2MctPpoxU9tyuUe4ZXcC3_lknJMNDcLvvZOC873rJut9P0CVuYrUw/s1600/IMG-20241229-WA0073.jpg',  span: BENTO_SPANS[5]  },
  { id: 7,  title: 'Llano Grande',   desc: '', url: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg2sVmGgJfAVQZlLoFz31BOjEB4Iv6uwf3-hQu5Brg5-A0Yr5Vb2KKMSQgneOhHyENqU8KjwWM-SHIKFAu3GQ5zJ4DTLFJ_iQibfMmCFFWvqTvv6b9zafO_tKw2zZEOaurfIhyphenhyphenBpf-jkdD5OHw8HPLxnAggwMK_zuChJq21FovXLtAGymHrK1N5e-pANB0/s1600/IMG-20241231-WA0014.jpg',  span: BENTO_SPANS[6]  },
  { id: 8,  title: 'Universidad',   desc: '', url: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiAX4HHxVLweIRnOEF6cj9v_kdlrbdnBMwNP_vhSQJ7hHRucrN-MFVRxVy9JJ0Ptoe0Ao1UuIAU5mj3JczR1jrW3EJal7r4kSUsXlv2UrE1P4zqBf0imjQO_bSfa3IgxnueNSUu-stjy_8qMcobZ5RGe1xr7yQyRvDtWezcX1RTNX8B9203Vspx1rVNjmg/s1600/IMG-20250110-WA0043.jpg',  span: BENTO_SPANS[7]  },
  { id: 9,  title: 'Ocaña',   desc: '', url: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiX8P4z6k-9XUsTRHwe7WZ4E2UWIZbFXq9x6YK1CozVuzHZy5CWgwTXsSYmQiV5ykRg0sH-SJqL4-pGVy5ZMukFbLh4JJwwxmhmPZv2jB-0rqqCj578ccRGBfO6v4SmN2bak4Yljc6DG7qd-QpC95I7bojqeB1mf16Om5RFJImD7kiDNQ_J164yoCygYMo/s1600/IMG-20250107-WA0007.jpg',  span: BENTO_SPANS[8]  },
  { id: 10, title: 'Cisneros',  desc: '', url: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjnxbQFaIUi1ASMnKbnhQbWKOesDapA3yeqeqZibLDnxd0lLhJxG6ms6uid28lAAbysDGGQM59pDEGFokhAF5QKFvX0gzLbQF0yLd-Nrm3JGIqwrvi9tjTTlUUPhqKkka914M7bSqgv3JFJb4afsCRt6u4XeddCHNtUadPXACF37gIOhthJ9Y0-lAzqjXg/s1600/20260215_140542.jpg',  span: BENTO_SPANS[9]  },
  { id: 11, title: 'Cisneros',  desc: '', url: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhzRAdLx_nMMGwmDTkIJCxVG7BeDvxPuoq7-e4oXkelppOBnMzWZ-NwkeAhBh9tAUWsvv13pkXepwVoBuIJkckK36owOiqQwYqdLM7oV47ut9eEFILT1JeW1EXlKobkju67yj0N1skPTF_NzSg9r5w3jNvIKTkLlFTlJ1bcHRpaUVOkNN0agXgnGfdNENY/s1600/20260215_140910.jpg',  span: BENTO_SPANS[10] },
  { id: 12, title: 'Caldas',  desc: '', url: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhH7sa92tN6c0j9vnTQ90v1-6XAK3iMbmDuoaMJbwIumIklTyVb9Hl0kDEnzxPy0BL2d8WkwXY11irqNJcIfcRzIW0HZ2we3oVNgIcGtT2UNopU_fzV2AKfKZn92mB6p58KY2GVvTji7__zPwUrLfBjmzZboRptexWY8fKFjY53_c_cPEHNoVfg85ip8pI/s1600/20260214_200745.jpg',  span: BENTO_SPANS[11] },
  { id: 13, title: 'La Estrella',  desc: '', url: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgz8sjyDuZzOceBnOSmwNGBP0Kn2sYjr0sdyQOEVqLsu-f2c39BJHrKTqXayws74U3ZnRGUADc-kgaLgZzUiRTJgfH-IPoxpyZiNyTvy-DIg0w4AlQz_pFC-LyQbKG-4pOJzC2B63E72apbxufy7wFkz_NA9gNArZyxpQ7fbHWDUefmG8-AHmwaiSYdNX8/s1600/20260214_212824.jpg',  span: BENTO_SPANS[12] },
  { id: 14, title: 'Medellin',  desc: '', url: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEj-k_qTrvC6WgRZkd0cp6YG5bGs28Ip0JpF-qGc3WhKnOx0ohMkkLO5D1LaHIdHo0LuYgxDlW-I6HCXjkYlAZXzEuBcDUSpta1bPmIlXKSNmF97Ko-9Rv0HhhwfzFfA5FeiSZjzbqroM1pBF1DltsqyB_GJe7ossVnI_lPUwbFzSGCV_2zmivoVNoOT5Cg/s1600/20260211_123324.jpg',  span: BENTO_SPANS[13] },
  { id: 15, title: 'Caldas',  desc: '', url: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEj_ScAQKCh-hdyTCCWBa7_vLjmGIeoZziTCWL9aoYdDf3ezGw-xiI0NPGyYOoOaiBcTnL757G6oqsiF_OG9S1WOSZ7lB34rHOyHp9nkpEyj8zuw16dalhb8z1Ek0ehWPpgc0vQvFn0jaMY8VXQTwtOZ8lYpjiNL9Y8xmvF-iYuWdPrMxEyXaGFO23T4TCs/s1600/20260214_200645.jpg',  span: BENTO_SPANS[14] },
  { id: 16, title: 'Ocaña',  desc: '', url: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg8fTwXfLXqEf_lgCRcoqdHl9aCBkm9BSHZgXtXheWqKX_Lq3bEED24P6xkjcyCvsJQ0_Ktr1VyNNNaEw4EJOadDIAkcrqvb5cDuarQFeFv3wfdeeB-TrrdkBX-3WoKwkI5dIpZYh3Il6Tz3uzlWMv46Tjs1eP63pw07m39dMGJZ21lPatPsJhBaAMnhpM/s1600/20251231_213919~2.jpg',  span: BENTO_SPANS[15] },
  { id: 17, title: 'La Estrella',  desc: '', url: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjk7a75i4G3WNoLtSS5hn1YJSXBVC-1PfkP_f7ONuqn2I7fk1kwK7onXMMmz0B3zh2bszq16sJk-Yf9JjZK87Nhi2ynzVjLXqyAN_supos3ti66nKVTHocLXyGifsa6ZGW5Bo0N78lDw5AMlLhTg477VfnvZWWKnRzOumSaZy3_lXYK3Qg-NQNR66KZU1U/w113-h200/20260221_203228.jpg',  span: BENTO_SPANS[16] },
  { id: 18, title: 'Ocaña',  desc: '', url: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjYGRzYabI-oEQyafv2j-0a5iIIxbLtScqwRJTlksWVTKZiG0283iZaNqkjvBa0nkF3uWY-HcsD2cXJ0yLOlPV_phyphenhyphenDB6v8AehphGFfmjfxe_BegcoXJ6aGoEMoLKaVdCS4DJGx50QGM-WVfdPzx1cO7yAE60Ocien8XSinfEgXeBEqxCoRmZwO1E2rru0/s1600/20251130_211827.jpg',  span: BENTO_SPANS[17] },
  { id: 19, title: 'Ocaña',  desc: '', url: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEj-MED7SBongMCPi48IGT4TjbpRR99nMPjB5bSgnAsaFPZnp3uO4yTCBoTLhIR5wt4Io0StUYk_zDpGgd0_MZ6BuvlId098xiFemTCca5Q1UalIPVkTu6tj55Ui6g446-L6GoHAw9Cm_Yx44aQFeLSBsuv6S8iTAODz1Sh_QvVIMopmgfePtRdVkLI5DjI/s1600/20251130_210532.jpg',  span: BENTO_SPANS[18] },
  { id: 20, title: 'Ábrego',  desc: '', url: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiqWcP45yOuyivywCpNJjGDE6gTF2uEd-aXY2EmupqvRge9B21h5eaIRicBsCfpNdiE6p1H5-DkQSSYr5QyQjRQFbnLCv_DlpUf_p_Jxn5pZN7ME7GQzx1AO9doFz5BS7qhyphenhyphenZQLqK5wANvrKB569UOu1OG_gN66EGA-4w_7pzVABbwoUlf304XL6v8ajec/s1600/20251102_172959.jpg',  span: BENTO_SPANS[19] },
  { id: 21, title: 'Ocaña',  desc: '', url: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEj7yr394_abPedQWxLCELJTAV39Ws2OoO88z6xOV_9B_B3MIBYu17a_FXX2pjYkr5XnI5EGeVyGSpGGBZaOgoTlAPzIPaYrCir_ttKDuIzAtyIZS5K6P5HUEzTzXp1-Tcagv1j7Z9X9UfihDsE0voRkgE5eZoIOnOvCUfshJJpLmNoQ5FeI6U_3tU4_xjM/s1600/20250602_133402.jpg',  span: BENTO_SPANS[20] },
  { id: 22, title: 'El Jardín',  desc: '', url: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjaryyY7TF5LXFxEPi4x96Hv0AGn5owHs6Q0uB1vsILYWCSXyUH5UvR3kgImbDOcDKE-5XzOJTnQMRGzR5LqUUKiLpC8_PqQyyXSlmg_s3sLusS35ADUWwOUPOtCoJ2j0SzsGEaiGwqqB_zsxTqFw7Gr3NH1GPE63LE5hxZwXXYH34mrVt_UPEKeChBM5k/s1600/IMG_20250426_115825_140.jpg',  span: BENTO_SPANS[21] },
  { id: 23, title: 'El Jardín',  desc: '', url: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiZVK9FLof7K9cv8ADbTpUgQJwS6adOFlbcKcXpeNoC-omDFweAGwQHjz6Vysg4lj7W-0HbKcQrhhpzNHBVtfAOgZdJfnNArs3_qjpHkMEDglpPqFC-gzbXhZi5M_1y3HRYiLqfRGuGGk4ZukdcK4C41oEE5Ks2Iz1PjhZ-XMvDbe92g-fWK8-ZVvn622Y/s1600/IMG_20250426_115748_245.jpg',  span: BENTO_SPANS[22] },
  { id: 24, title: 'Ábrego',  desc: '', url: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhJg29DGx98dW5YuB-XzwdyEzWhcnBp-hOte_67dc7aOAunr2xi6Ng7WgGN3Wy-jpGLBGrCCFnSmzrVvbt5GotYEhk6k8G-QECFHUqSOAWvs3wvjdTLbA-RZi0kNyXQDpppBX85PTE2wK20FvFQgHWhtSCcJ-yaNPjqr_HLYM4gsLg1Ae8DU0f-veG3z10/s1600/IMG-20250419-WA0036.jpg',  span: BENTO_SPANS[23] },
]

// ─── Tipos y variantes ────────────────────────────────────────────────────────

type View = 'fotos' | 'carta'

const slideVariants = {
  enter: (dir: number) => ({ opacity: 0, x: dir * 50 }),
  center: { opacity: 1, x: 0, transition: { duration: 0.35, ease: 'easeOut' } },
  exit:   (dir: number) => ({ opacity: 0, x: dir * -50, transition: { duration: 0.25 } }),
}

// ─── Dashboard ────────────────────────────────────────────────────────────────

const Dashboard: React.FC<DashboardProps> = ({onLogout }) => {
  const [view, setView] = useState<View>('fotos')
  const [dir, setDir]   = useState(1)

  const goTo = (target: View) => {
    if (target === view) return
    setDir(target === 'carta' ? 1 : -1)
    setView(target)
  }

  return (
    <div className="min-h-screen" style={{ background: '#F0FFDF' }}>

      {/* ── Navbar ── */}
      <nav
        className="sticky top-0 z-40 flex items-center justify-between px-5 py-3"
        style={{
          background: 'rgba(240,255,223,0.88)',
          backdropFilter: 'blur(14px)',
          borderBottom: '1px solid rgba(168,223,142,0.25)',
          boxShadow: '0 1px 12px rgba(168,223,142,0.12)',
        }}
      >
        {/* Logo */}
        <div className="flex items-center gap-2">
          <motion.span
            animate={{ scale: [1, 1.18, 1] }}
            transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut' }}
            className="text-xl"
          >
            🌷
          </motion.span>
          <span className="font-story text-2xl" style={{ color: '#A8DF8E' }}>
            Feliz Cumpleaños
          </span>
        </div>

        {/* Tabs */}
        <div
          className="flex items-center gap-1 rounded-full p-1"
          style={{ background: 'rgba(255,255,255,0.55)', border: '1px solid rgba(168,223,142,0.25)' }}
        >
          {(['fotos', 'carta'] as View[]).map((tab) => (
            <button
              key={tab}
              onClick={() => goTo(tab)}
              className={`
                flex items-center gap-1.5 px-4 py-1.5 rounded-full
                font-nunito text-sm font-semibold capitalize
                transition-all duration-200
                ${view === tab ? 'text-white shadow-md' : 'text-gray-500 hover:text-gray-700'}
              `}
              style={view === tab
                ? { background: tab === 'fotos' ? '#A8DF8E' : '#FFAAB8' }
                : {}
              }
            >
              {tab === 'fotos' ? <Camera size={14} /> : <Mail size={14} />}
              {tab === 'fotos' ? 'Fotos' : 'Carta'}
            </button>
          ))}
        </div>

        {/* Logout */}
        <button
          onClick={onLogout}
          className="flex items-center gap-1.5 px-4 py-2 rounded-full font-nunito text-sm font-semibold transition-all hover:scale-105 hover:shadow-md"
          style={{ background: '#A8DF8E', color: '#2d5a1b' }}
        >
          <LogOut size={14} />
          Salir
        </button>
      </nav>

      {/* ── Vistas con transición ── */}
      <AnimatePresence mode="wait" custom={dir}>
        {view === 'fotos' ? (
          <motion.div
            key="fotos"
            custom={dir}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
          >
            {/* Saludo hero */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center pt-12 pb-6 px-4"
            >
              <motion.div
                animate={{ rotate: [0, 8, -8, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
                className="text-5xl mb-3 inline-block"
              >
                🌷
              </motion.div>
              <h1 className="font-story text-6xl md:text-7xl drop-shadow-sm" style={{ color: '#A8DF8E' }}>
                Feliz Cumpleaños Mi Amor
              </h1>
              <p className="font-nunito text-gray-400 mt-2 text-base italic">
                24/04/2002 <br></br>
                24 momentos especiales para ti ✨
              </p>
            </motion.div>

            {/* Galería */}
            <BentoGallery
              imageItems={PHOTO_ITEMS}
              title="Nuestros Momentos"
              description="Click en cualquier foto para verla · Usa las flechas para navegar"
            />

            {/* CTA carta */}
            <div className="flex justify-center py-14">
              <motion.button
                onClick={() => goTo('carta')}
                whileHover={{ scale: 1.05, boxShadow: '0 8px 30px rgba(255,170,184,0.5)' }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center gap-2 px-9 py-3.5 rounded-full font-story text-xl text-white shadow-lg"
                style={{ background: 'linear-gradient(135deg, #FFD8DF 0%, #FFAAB8 100%)' }}
              >
                💌 Ver mi carta
              </motion.button>
            </div>
          </motion.div>

        ) : (
          <motion.div
            key="carta"
            custom={dir}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
          >
            <LetterCard />

            {/* CTA volver */}
            <div className="flex justify-center py-14">
              <motion.button
                onClick={() => goTo('fotos')}
                whileHover={{ scale: 1.05, boxShadow: '0 8px 30px rgba(168,223,142,0.4)' }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center gap-2 px-9 py-3.5 rounded-full font-story text-xl shadow-lg"
                style={{ background: 'linear-gradient(135deg, #A8DF8E 0%, #F0FFDF 100%)', color: '#2d5a1b' }}
              >
                <Camera size={18} />
                Ver las fotos
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="text-center pb-10 font-nunito text-gray-400 text-sm">
        <motion.span
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ repeat: Infinity, duration: 3 }}
        >
          Hecho con 💚 solo para ti <br></br>
          Eiler
        </motion.span>
      </footer>
    </div>
  )
}

export default Dashboard
