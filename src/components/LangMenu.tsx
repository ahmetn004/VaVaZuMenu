import { useEffect, useRef, useState } from 'react'
import { LANGS, useLang } from '../i18n'
import { Flag } from './Flags'

/** Language picker: flag button that opens a list of flags + language names. */
export default function LangMenu() {
  const { lang, setLang, t } = useLang()
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const close = (e: PointerEvent) => !ref.current?.contains(e.target as Node) && setOpen(false)
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('pointerdown', close)
    document.addEventListener('keydown', esc)
    return () => {
      document.removeEventListener('pointerdown', close)
      document.removeEventListener('keydown', esc)
    }
  }, [open])

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={t('Language')}
        className="flex items-center gap-2 rounded-full bg-white/5 py-1.5 pl-1.5 pr-3 text-[11px] font-semibold uppercase ring-1 ring-white/10"
      >
        <Flag lang={lang} className="h-6 w-6" />
        {lang}
        <svg viewBox="0 0 24 24" className={`h-3 w-3 transition-transform ${open ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>
      {open && (
        <ul role="listbox" aria-label={t('Language')} className="absolute right-0 top-full z-40 mt-2 w-44 overflow-hidden rounded-2xl bg-[#1f140e] p-1 shadow-[0_20px_40px_-10px_rgba(0,0,0,.8)] ring-1 ring-white/10">
          {LANGS.map((l) => (
            <li key={l.id} role="option" aria-selected={lang === l.id}>
              <button
                type="button"
                onClick={() => {
                  setLang(l.id)
                  setOpen(false)
                }}
                className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm ${lang === l.id ? 'bg-[#e9c79a] font-semibold text-[#1a100b]' : 'text-[#f6ead9]/85'}`}
              >
                <Flag lang={l.id} className="h-6 w-6 shrink-0" />
                {l.name}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
