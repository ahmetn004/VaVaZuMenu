import { useEffect, useRef, type ReactNode } from 'react'

type Props = {
  children: ReactNode
  className?: string
  max?: number
}

/** Card that tilts in 3D following the finger (or phone gyroscope when available). */
export default function TiltCard({ children, className = '', max = 12 }: Props) {
  const ref = useRef<HTMLDivElement>(null)

  const apply = (rx: number, ry: number) => {
    const el = ref.current
    if (!el) return
    el.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`
    el.style.setProperty('--gx', `${50 + ry * 3}%`)
    el.style.setProperty('--gy', `${50 - rx * 3}%`)
  }

  useEffect(() => {
    const onOrient = (e: DeviceOrientationEvent) => {
      if (e.beta == null || e.gamma == null) return
      const rx = Math.max(-max, Math.min(max, (e.beta - 45) / 3))
      const ry = Math.max(-max, Math.min(max, e.gamma / 3))
      apply(-rx, ry)
    }
    window.addEventListener('deviceorientation', onOrient)
    return () => window.removeEventListener('deviceorientation', onOrient)
  }, [max])

  const onMove = (e: React.PointerEvent) => {
    const r = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    apply(-y * max * 2, x * max * 2)
  }

  return (
    <div
      className="[perspective:900px]"
      onPointerMove={onMove}
      onPointerLeave={() => apply(0, 0)}
      onPointerUp={() => apply(0, 0)}
    >
      <div ref={ref} className={`tilt relative transition-transform duration-300 ease-out [transform-style:preserve-3d] ${className}`}>
        {children}
        <div className="tilt-glare pointer-events-none absolute inset-0 rounded-[inherit]" />
      </div>
    </div>
  )
}
