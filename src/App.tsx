import { useEffect, useRef, useState } from 'react'
import heroImg from './assets/vavazu.webp'
import { categories, formatItemPrice, type Category, type CategoryId, type MenuItem } from './menu'
import { categoryIcons } from './components/Icons'
import TiltCard from './components/TiltCard'
import Carousel3D from './components/Carousel3D'
import ItemSheet from './components/ItemSheet'
import { useLang } from './i18n'
import LangMenu from './components/LangMenu'
import Preloader from './components/Preloader'

export default function App() {
  const { t } = useLang()
  const [active, setActive] = useState<CategoryId>('hot')
  const [selected, setSelected] = useState<{ item: MenuItem; category: Category } | null>(null)
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({})
  const navRef = useRef<HTMLDivElement>(null)
  const clickLock = useRef(false)

  // Highlight the quick button for the section currently in view
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        if (clickLock.current) return
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id as CategoryId))
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    Object.values(sectionRefs.current).forEach((el) => el && io.observe(el))
    return () => io.disconnect()
  }, [])

  const goTo = (id: CategoryId) => {
    setActive(id)
    clickLock.current = true
    const el = sectionRefs.current[id]
    if (el) {
      const offset = (navRef.current?.offsetHeight ?? 0) + 12
      window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - offset, behavior: 'smooth' })
    }
    setTimeout(() => (clickLock.current = false), 800)
  }

  return (
    <div className="min-h-dvh bg-[#140c08] text-[#f6ead9]">
      <Preloader />
      <main className="mx-auto max-w-[480px] overflow-x-clip pb-16">
        {/* Header */}
        <header className="flex items-center justify-between px-6 pt-6">
          <div>
            <p className="font-logo text-3xl">
              VaVaZu<span className="text-[#e9c79a]">.</span>
            </p>
            <p className="text-[11px] uppercase tracking-[0.25em] text-[#f6ead9]/40">{t('Best on Balkan est. 1981')}</p>
          </div>
          <LangMenu />
        </header>

        {/* Hero */}
        <section className="px-6 pt-6">
          <TiltCard className="h-[420px] overflow-hidden rounded-[32px] shadow-[0_40px_80px_-30px_rgba(0,0,0,.9)] ring-1 ring-white/10">
            <img src={heroImg} alt="Vavazu" className="absolute inset-0 h-full w-full scale-110 object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#140c08] via-[#140c08]/20 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 [transform:translateZ(60px)]">
              <p className="text-xs uppercase tracking-[0.25em] text-[#e9c79a]">{t("Today's menu")}</p>
              <h1 className="font-display mt-2 text-[min(44px,calc((100vw-96px)/8.4))] leading-none text-balance">
                {t('I’m at VaVaZu,')}
                <br />
                <em className="text-[#e9c79a]">{t('come have a coffee.')}</em>
              </h1>
            </div>
          </TiltCard>
        </section>

        {/* Quick buttons */}
        <div ref={navRef} className="sticky top-0 z-30 mt-6 bg-[#140c08]/85 px-4 py-2.5 backdrop-blur-xl">
          <nav className="flex flex-wrap justify-center gap-1.5" aria-label={t('Menu categories')}>
            {categories.map((c) => {
              const Icon = categoryIcons[c.id]
              const on = active === c.id
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => goTo(c.id)}
                  aria-current={on}
                  className={`flex w-[calc(25%-5px)] flex-col items-center gap-1 rounded-2xl py-2 transition-all duration-300 active:scale-95 ${on ? 'bg-[#e9c79a] text-[#1a100b] shadow-[0_12px_30px_-12px_#e9c79a]' : 'bg-white/5 text-[#f6ead9]/75 ring-1 ring-white/10'}`}
                >
                  <Icon className="h-4 w-4" />
                  <span className="text-[11px] font-semibold leading-none">{t(c.nav)}</span>
                </button>
              )
            })}
          </nav>
        </div>

        {/* 3D carousel */}
        <section className="pt-8">
          <div className="px-6">
            <h2 className="font-display text-2xl">{t('Explore')}</h2>
            <p className="text-sm text-[#f6ead9]/50">{t('Swipe to spin, tap a card to open it')}</p>
          </div>
          <div className="mt-2">
            <Carousel3D onSelect={goTo} />
          </div>
        </section>

        {/* Menu sections */}
        {categories.map((c) => (
          <section
            key={c.id}
            id={c.id}
            ref={(el) => {
              sectionRefs.current[c.id] = el
            }}
            className="px-6 pt-12"
          >
            <TiltCard max={8} className="h-40 overflow-hidden rounded-[28px] ring-1 ring-white/10">
              <img src={c.image} alt={t(c.label)} className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#140c08] via-[#140c08]/60 to-transparent" />
              <div className="absolute inset-y-0 left-0 flex flex-col justify-center p-6 [transform:translateZ(40px)]">
                <h2 className="font-display text-3xl">{t(c.label)}</h2>
                <p className="mt-1 max-w-[180px] text-xs text-[#f6ead9]/60">{t(c.tagline)}</p>
              </div>
            </TiltCard>

            <ul className="mt-4 divide-y divide-white/5">
              {c.items.map((item) => (
                <li key={item.name}>
                  <button
                    type="button"
                    onClick={() => setSelected({ item, category: c })}
                    className="flex w-full items-center gap-4 py-4 text-left transition-transform active:scale-[0.98]"
                  >
                    <img src={item.image ?? c.image} alt="" loading="lazy" decoding="async" className="h-14 w-14 shrink-0 rounded-2xl object-cover ring-1 ring-white/10" />
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center gap-2">
                        <span className="truncate font-semibold">{t(item.name)}</span>
                        {item.tag && (
                          <span className="rounded-full bg-[#e9c79a]/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#e9c79a]">
                            {t(item.tag)}
                          </span>
                        )}
                      </span>
                      <span className="mt-0.5 block truncate text-sm text-[#f6ead9]/50">{item.variants ? item.variants.map((v) => t(v.label)).join(' / ') : item.description ? t(item.description) : ''}</span>
                    </span>
                    <span className="font-display shrink-0 text-lg text-[#e9c79a]">{formatItemPrice(item)}</span>
                  </button>
                </li>
              ))}
            </ul>
          </section>
        ))}

        <footer className="px-6 pt-14 text-center text-xs text-[#f6ead9]/35">
          <p className="font-logo text-xl text-[#f6ead9]/60">VaVaZu.</p>
          <p className="mt-1">{t('All rights reserved')}</p>
          <p className="mt-3 text-[#f6ead9]/60">{t('Made by Ahmet Nisic')}</p>
          <a href="tel:+381600444111" className="inline-block px-4 py-3 text-[#f6ead9]/60">
            {t('Need a website? Call:')} 060 0444 111
          </a>
        </footer>

        <div className="px-6 pt-6 text-center">
          <a
            href={import.meta.env.BASE_URL === '/' ? 'https://vavazu.vercel.app/' : '/'}
            className="inline-flex min-h-[52px] items-center rounded-full bg-[#e9c79a] px-8 font-semibold text-[#1a100b] transition-transform active:scale-[0.98]"
          >
            {t('Back to the website')}
          </a>
        </div>
      </main>

      <ItemSheet item={selected?.item ?? null} category={selected?.category ?? null} onClose={() => setSelected(null)} />
    </div>
  )
}
