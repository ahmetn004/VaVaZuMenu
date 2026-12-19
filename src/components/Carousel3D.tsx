import { useRef, useState } from 'react'
import { categories, type CategoryId } from '../menu'
import { useLang } from '../i18n'
import { categoryIcons } from './Icons'

const STEP = 360 / categories.length

/** Swipeable 3D ring of category cards. Tap the front card to jump to that section. */
export default function Carousel3D({ onSelect }: { onSelect: (id: CategoryId) => void }) {
  const { t } = useLang()
  const [angle, setAngle] = useState(0)
  const [dragging, setDragging] = useState(false)
  const drag = useRef({ x: 0, start: 0, moved: 0 })

  const front = ((Math.round(-angle / STEP) % categories.length) + categories.length) % categories.length

  const onDown = (e: React.PointerEvent) => {
    drag.current = { x: e.clientX, start: angle, moved: 0 }
    setDragging(true)
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  const onMove = (e: React.PointerEvent) => {
    if (!dragging) return
    const dx = e.clientX - drag.current.x
    drag.current.moved = Math.max(drag.current.moved, Math.abs(dx))
    setAngle(drag.current.start + dx * 0.45)
  }
  const onUp = () => {
    setDragging(false)
    setAngle((a) => Math.round(a / STEP) * STEP)
  }

  const rotateTo = (i: number) => {
    // shortest path to card i
    const target = -i * STEP
    let diff = (target - angle) % 360
    if (diff > 180) diff -= 360
    if (diff < -180) diff += 360
    setAngle(Math.round((angle + diff) / STEP) * STEP)
  }

  return (
    <div className="select-none">
      <div
        className="relative mx-auto h-[300px] touch-pan-y [perspective:1100px]"
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
      >
        <div
          className={`absolute inset-0 [transform-style:preserve-3d] ${dragging ? '' : 'transition-transform duration-700 ease-[cubic-bezier(.2,.8,.2,1)]'}`}
          style={{ transform: `translateZ(-230px) rotateY(${angle}deg)` }}
        >
          {categories.map((c, i) => {
            const Icon = categoryIcons[c.id]
            const isFront = i === front
            return (
              <button
                key={c.id}
                type="button"
                aria-label={`${t('Open')} ${t(c.label)}`}
                onClick={() => {
                  if (drag.current.moved > 8) return
                  if (isFront) onSelect(c.id)
                  else rotateTo(i)
                }}
                className="absolute left-1/2 top-1/2 -ml-[105px] -mt-[140px] h-[280px] w-[210px] overflow-hidden rounded-[28px] text-left shadow-[0_30px_60px_-20px_rgba(0,0,0,.8)] ring-1 ring-white/10 [backface-visibility:hidden]"
                style={{ transform: `rotateY(${i * STEP}deg) translateZ(230px)` }}
              >
                <img src={c.image} alt="" draggable={false} className="absolute inset-0 h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#140c08] via-[#140c08]/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <span className="mb-3 grid h-10 w-10 place-items-center rounded-full bg-[#e9c79a] text-[#1a100b]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <p className="font-display text-2xl leading-none text-[#f6ead9]">{t(c.label)}</p>
                  <p className="mt-1.5 text-xs text-[#f6ead9]/60">{c.items.length} {t(c.id === 'dessert' ? 'treats' : 'drinks')}</p>
                </div>
              </button>
            )
          })}
        </div>
      </div>

      <div className="mt-4 flex items-center justify-center gap-2">
        {categories.map((c, i) => (
          <button
            key={c.id}
            type="button"
            aria-label={`${t('Rotate to')} ${t(c.label)}`}
            onClick={() => rotateTo(i)}
            className={`h-1.5 rounded-full transition-all duration-300 ${i === front ? 'w-6 bg-[#e9c79a]' : 'w-1.5 bg-[#f6ead9]/25'}`}
          />
        ))}
      </div>
    </div>
  )
}
