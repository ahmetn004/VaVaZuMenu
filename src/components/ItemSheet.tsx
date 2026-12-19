import { useEffect, useRef, useState } from 'react'
import { SIZES, formatPrice, type Category, type MenuItem } from '../menu'
import { useLang } from '../i18n'
import { CloseIcon, RotateIcon } from './Icons'

type Props = {
  item: MenuItem | null
  category: Category | null
  onClose: () => void
}

/** Bottom sheet with a drag-to-spin 3D drink "coaster" and size selector. */
export default function ItemSheet({ item, category, onClose }: Props) {
  const { t } = useLang()
  const [size, setSize] = useState<(typeof SIZES)[number]['id']>('M')
  const [spin, setSpin] = useState(0)
  const [dragging, setDragging] = useState(false)
  const start = useRef({ x: 0, spin: 0 })
  const open = !!item

  useEffect(() => {
    if (item) {
      setSize('M')
      setSpin(-25)
      const t = setTimeout(() => setSpin(0), 50)
      return () => clearTimeout(t)
    }
  }, [item])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])

  const sizeInfo = SIZES.find((s) => s.id === size)!
  const price = item ? item.price + (item.sizes ? sizeInfo.add : 0) : 0

  return (
    <div className={`fixed inset-0 z-50 ${open ? '' : 'pointer-events-none'}`} aria-hidden={!open}>
      <div
        onClick={onClose}
        className={`absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${open ? 'opacity-100' : 'opacity-0'}`}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={item ? t(item.name) : undefined}
        className={`absolute inset-x-0 bottom-0 mx-auto max-w-[480px] rounded-t-[32px] bg-[#1f140e] px-6 pb-8 pt-3 text-[#f6ead9] ring-1 ring-white/10 transition-transform duration-500 ease-[cubic-bezier(.2,.8,.2,1)] ${open ? 'translate-y-0' : 'translate-y-full'}`}
      >
        <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-white/20" />
        <button
          type="button"
          onClick={onClose}
          aria-label={t('Close')}
          className="absolute right-5 top-5 grid h-9 w-9 place-items-center rounded-full bg-white/10"
        >
          <CloseIcon className="h-4 w-4" />
        </button>

        {item && category && (
          <>
            <div
              className="relative mx-auto h-56 w-56 touch-none [perspective:800px]"
              onPointerDown={(e) => {
                start.current = { x: e.clientX, spin }
                setDragging(true)
                e.currentTarget.setPointerCapture(e.pointerId)
              }}
              onPointerMove={(e) => dragging && setSpin(start.current.spin + (e.clientX - start.current.x) * 0.8)}
              onPointerUp={() => setDragging(false)}
              onPointerCancel={() => setDragging(false)}
            >
              <div
                className={`relative h-full w-full [transform-style:preserve-3d] ${dragging ? '' : 'transition-transform duration-700 ease-out'}`}
                style={{ transform: `rotateX(18deg) rotateY(${spin}deg)` }}
              >
                {/* coin-like edge layers for real depth */}
                {[...Array(6)].map((_, i) => (
                  <div
                    key={i}
                    className="absolute inset-0 rounded-full bg-[#3a2418]"
                    style={{ transform: `translateZ(${-i * 2 - 2}px)` }}
                  />
                ))}
                <img
                  src={item.image ?? category.image}
                  alt={t(item.name)}
                  draggable={false}
                  className="absolute inset-0 h-full w-full rounded-full object-cover ring-4 ring-[#e9c79a]/30"
                />
              </div>
              <div className="absolute -bottom-6 left-1/2 h-6 w-40 -translate-x-1/2 rounded-[50%] bg-black/50 blur-xl" />
            </div>
            <p className="mt-8 flex items-center justify-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-[#f6ead9]/40">
              <RotateIcon className="h-3.5 w-3.5" /> {t('Drag to spin')}
            </p>

            <div className="mt-5 flex items-end justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-[#e9c79a]">{t(category.label)}</p>
                <h3 className="font-display mt-1 text-3xl leading-tight">{t(item.name)}</h3>
              </div>
              <p className="font-display text-2xl text-[#e9c79a]">{formatPrice(price)}</p>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-[#f6ead9]/65">{t(item.description)}</p>

            {item.sizes && (
              <div className="mt-6 grid grid-cols-3 gap-2" role="radiogroup" aria-label={t('Size')}>
                {SIZES.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    role="radio"
                    aria-checked={size === s.id}
                    onClick={() => setSize(s.id)}
                    className={`rounded-2xl py-3 text-center transition-all ${size === s.id ? 'bg-[#e9c79a] text-[#1a100b] shadow-[0_10px_30px_-10px_#e9c79a]' : 'bg-white/5 text-[#f6ead9]/80 ring-1 ring-white/10'}`}
                  >
                    <span className="block text-sm font-semibold">{t(s.label)}</span>
                    <span className="block text-[11px] opacity-70">{s.ml} ml</span>
                  </button>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}
