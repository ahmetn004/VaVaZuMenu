import { useEffect, useState } from 'react'

const DURATION = 3000

/** Full-screen intro: "VaVaZu" is written out in script lettering, then fades away after 3 s. */
export default function Preloader() {
  const [leaving, setLeaving] = useState(false)
  const [gone, setGone] = useState(false)

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    const fade = setTimeout(() => setLeaving(true), DURATION - 400)
    const done = setTimeout(() => {
      setGone(true)
      document.body.style.overflow = ''
    }, DURATION)
    return () => {
      clearTimeout(fade)
      clearTimeout(done)
      document.body.style.overflow = ''
    }
  }, [])

  if (gone) return null

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] grid place-items-center bg-[#140c08] transition-opacity duration-[400ms] ${leaving ? 'opacity-0' : 'opacity-100'}`}
    >
      <div className="flex flex-col items-center select-none">
        <p className="preloader-write font-script px-8 text-[clamp(56px,20vw,88px)] leading-none text-[#e9c79a]">VaVaZu</p>
        <svg viewBox="0 0 260 24" className="-mt-1 h-6 w-[260px] overflow-visible" fill="none">
          <path
            className="preloader-stroke"
            pathLength={1}
            d="M6 17 C 50 13, 92 15, 130 11 S 214 6, 254 3"
            stroke="#e9c79a"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
        <p className="preloader-est mt-1 text-xs uppercase tracking-[0.35em] text-[#e9c79a]/45">est. 1981</p>
      </div>
    </div>
  )
}
