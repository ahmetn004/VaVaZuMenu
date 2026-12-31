import type { Lang } from '../i18n'

/** Small round SVG flags (emoji flags do not render on Windows). */
export function Flag({ lang, className }: { lang: Lang; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <defs>
        <clipPath id={`flag-${lang}`}>
          <circle cx="12" cy="12" r="12" />
        </clipPath>
      </defs>
      <g clipPath={`url(#flag-${lang})`}>
        {lang === 'bs' && (
          <>
            <rect width="24" height="24" fill="#002395" />
            <polygon points="7,0 21,0 21,14" fill="#fecb00" transform="translate(0 0)" />
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <polygon key={i} points="0,-1.4 .4,-.4 1.4,-.4 .6,.2 .9,1.2 0,.6 -.9,1.2 -.6,.2 -1.4,-.4 -.4,-.4" fill="#fff" transform={`translate(${5 + i * 3.2} ${i * 3.2 - 1.5})`} />
            ))}
          </>
        )}
        {lang === 'sr' && (
          <>
            <rect width="24" height="8" fill="#c6363c" />
            <rect y="8" width="24" height="8" fill="#0c4076" />
            <rect y="16" width="24" height="8" fill="#fff" />
          </>
        )}
        {lang === 'en' && (
          <>
            <rect width="24" height="24" fill="#012169" />
            <path d="M0 0 24 24M24 0 0 24" stroke="#fff" strokeWidth="5" />
            <path d="M0 0 24 24M24 0 0 24" stroke="#c8102e" strokeWidth="2" />
            <path d="M12 0v24M0 12h24" stroke="#fff" strokeWidth="8" />
            <path d="M12 0v24M0 12h24" stroke="#c8102e" strokeWidth="4.5" />
          </>
        )}
        {lang === 'it' && (
          <>
            <rect width="8" height="24" fill="#009246" />
            <rect x="8" width="8" height="24" fill="#fff" />
            <rect x="16" width="8" height="24" fill="#ce2b37" />
          </>
        )}
        {lang === 'de' && (
          <>
            <rect width="24" height="8" fill="#000" />
            <rect y="8" width="24" height="8" fill="#dd0000" />
            <rect y="16" width="24" height="8" fill="#ffce00" />
          </>
        )}
      </g>
      <circle cx="12" cy="12" r="11.5" fill="none" stroke="rgba(255,255,255,.2)" />
    </svg>
  )
}
