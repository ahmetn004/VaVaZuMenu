import { useEffect, useRef, useState } from 'react'
import { formatPrice, type Category, type MenuItem } from '../menu'
import { useLang } from '../i18n'
import { CloseIcon, RotateIcon } from './Icons'

type Props = {
  item: MenuItem | null
  category: Category | null
  onClose: () => void
}

/** Resting pose of the coaster: slightly tilted back, turned by `y` degrees. */
const pose = (y: number) => new DOMMatrix().rotateAxisAngle(1, 0, 0, 18).rotateAxisAngle(0, 1, 0, y)

/** Bottom sheet with a drag-to-spin 3D drink "coaster" and size selector. */
export default function ItemSheet({ item, category, onClose }: Props) {
  const { t } = useLang()
  const [size, setSize] = useState(0)
  const [spin, setSpin] = useState(() => pose(0))
  const [dragging, setDragging] = useState(false)
  const drag = useRef({ id: -1, x: 0, y: 0 })
  const open = !!item

  useEffect(() => {
    if (item) {
      setSize(0)
      setSpin(pose(-25))
      const t = setTimeout(() => setSpin(pose(0)), 50)
      return () => clearTimeout(t)
    }
  }, [item])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])

  // Turn around the screen axes, so the coaster follows the finger in any direction without limits.
  const onSpin = (e: React.PointerEvent) => {
    const last = drag.current
    if (!dragging || e.pointerId !== last.id) return
    const dx = e.clientX - last.x
    const dy = e.clientY - last.y
    if (!dx && !dy) return
    drag.current = { id: last.id, x: e.clientX, y: e.clientY }
    setSpin((m) => new DOMMatrix().rotateAxisAngle(-dy, dx, 0, Math.hypot(dx, dy) * 0.8).multiply(m))
  }
  const onSpinEnd = (e: React.PointerEvent) => {
    if (e.pointerId === drag.current.id) setDragging(false)
  }

  const price = item ? (item.variants?.[size]?.price ?? item.price) : 0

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
              className="relative mx-auto h-56 w-56 touch-none select-none [perspective:800px]"
              onPointerDown={(e) => {
                if (dragging) return
                drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY }
                setDragging(true)
                e.currentTarget.setPointerCapture(e.pointerId)
              }}
              onPointerMove={onSpin}
              onPointerUp={onSpinEnd}
              onPointerCancel={onSpinEnd}
            >
              <div
                className={`relative h-full w-full [transform-style:preserve-3d] ${dragging ? '' : 'transition-transform duration-700 ease-out'}`}
                style={{ transform: spin.toString() }}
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
                  className="absolute inset-0 h-full w-full rounded-full object-cover ring-4 ring-[#e9c79a]/30 [backface-visibility:hidden]"
                />
                {/* back face */}
                <div
                  className="absolute inset-0 flex items-center justify-center rounded-full bg-[#3a2418] ring-4 ring-[#e9c79a]/30 [backface-visibility:hidden]"
                  style={{ transform: 'translateZ(-13px) rotateY(180deg)' }}
                >
                  <div className="flex flex-col items-center gap-2">
                    <span className="font-script text-5xl leading-none text-[#e9c79a]">VaVaZu</span>
                    <span className="text-[11px] uppercase tracking-[0.3em] text-[#e9c79a]/70">est 1981</span>
                  </div>
                </div>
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
            {item.description && <p className="mt-2 text-sm leading-relaxed text-[#f6ead9]/65">{t(item.description)}</p>}

            {item.variants && (
              <div className="mt-6 grid gap-2" style={{ gridTemplateColumns: `repeat(${item.variants.length}, minmax(0, 1fr))` }} role="radiogroup" aria-label={t('Size')}>
                {item.variants.map((v, i) => (
                  <button
                    key={v.label}
                    type="button"
                    role="radio"
                    aria-checked={size === i}
                    onClick={() => setSize(i)}
                    className={`rounded-2xl py-3 text-center transition-all ${size === i ? 'bg-[#e9c79a] text-[#1a100b] shadow-[0_10px_30px_-10px_#e9c79a]' : 'bg-white/5 text-[#f6ead9]/80 ring-1 ring-white/10'}`}
                  >
                    <span className="block text-sm font-semibold">{t(v.label)}</span>
                    <span className="block text-[11px] opacity-70">{formatPrice(v.price)}</span>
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
