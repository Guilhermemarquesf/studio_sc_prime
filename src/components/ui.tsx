import { ReactNode } from 'react'

const paths: Record<string, string> = {
  scan: 'M4 7V5a1 1 0 011-1h2M17 4h2a1 1 0 011 1v2M20 17v2a1 1 0 01-1 1h-2M7 20H5a1 1 0 01-1-1v-2M8 12h8',
  user: 'M12 12a4 4 0 100-8 4 4 0 000 8zM4 20c0-3.5 3.6-6 8-6s8 2.5 8 6',
  dumbbell: 'M6.5 6.5v11M17.5 6.5v11M3 9v6M21 9v6M6.5 12h11',
  weight: 'M7 8h10l3 12H4L7 8zM9.5 8a2.5 2.5 0 115 0',
  flame: 'M12 3c1 4 5 5 5 10a5 5 0 01-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-6 1-9z',
  pulse: 'M3 12h4l2-6 4 12 2-6h6',
  music: 'M9 18V5l11-2v13M9 18a3 3 0 11-6 0 3 3 0 016 0zM20 16a3 3 0 11-6 0 3 3 0 016 0z',
  heart: 'M12 20s-7-4.5-7-10a4 4 0 017-2.5A4 4 0 0119 10c0 5.5-7 10-7 10z',
  snow: 'M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9',
  grid: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
  shield: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3zM9 12l2 2 4-4',
  check: 'M5 12.5l4.5 4.5L19 7.5',
  x: 'M6 6l12 12M18 6L6 18',
  pin: 'M12 21s-7-6-7-11a7 7 0 1114 0c0 5-7 11-7 11zM12 12a2 2 0 100-4 2 2 0 000 4z',
  clock: 'M12 21a9 9 0 100-18 9 9 0 000 18zM12 7v5l3 2',
  wa: 'M3 21l1.6-4.8A8.5 8.5 0 1112 20.5a8.5 8.5 0 01-4-1L3 21zM9 8.5c0 3 2.5 5.5 5.5 5.5l1-1.3-1.8-1-0.8.7c-1-.4-1.8-1.2-2.2-2.2l.7-.8-1-1.8L9 8.5z',
  arrow: 'M5 12h14M13 6l6 6-6 6',
  route: 'M5 19a2 2 0 100-4 2 2 0 000 4zM19 9a2 2 0 100-4 2 2 0 000 4zM7 17h7a3 3 0 000-6h-4a3 3 0 010-6h7',
  lock: 'M6 11h12v9H6zM8 11V8a4 4 0 118 0v3',
  insta: 'M4 4h16v16H4zM12 16a4 4 0 100-8 4 4 0 000 8zM17 7.5h.01',
  close: 'M6 6l12 12M18 6L6 18',
}

export function Icon({ name, className = 'h-5 w-5' }: { name: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d={paths[name] ?? paths.grid} />
    </svg>
  )
}

export function Section({ id, eyebrow, title, intro, children }: { id?: string; eyebrow: string; title: string; intro?: string; children: ReactNode }) {
  return (
    <section id={id} className="mx-auto w-full max-w-7xl scroll-mt-24 px-4 py-14 sm:px-6 sm:py-20">
      <div className="mb-8 max-w-2xl sm:mb-12">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-steel/80">{eyebrow}</p>
        <h2 className="text-3xl font-extrabold leading-tight text-snow sm:text-5xl">{title}</h2>
        {intro && <p className="mt-4 text-base leading-relaxed text-snow/70">{intro}</p>}
      </div>
      {children}
    </section>
  )
}

type BtnProps = { href?: string; onClick?: () => void; children: ReactNode; variant?: 'primary' | 'ghost' | 'steel'; className?: string; icon?: string; external?: boolean }
export function Button({ href, onClick, children, variant = 'primary', className = '', icon, external = true }: BtnProps) {
  const base = 'inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition duration-200 active:scale-[0.97] '
  const styles = {
    primary: 'bg-royal text-white shadow-[0_10px_30px_-10px_rgba(37,99,235,0.9)] hover:bg-blue-500 hover:-translate-y-0.5',
    ghost: 'border border-white/15 bg-white/5 text-snow backdrop-blur hover:border-white/30 hover:bg-white/10',
    steel: 'bg-steel text-ink hover:bg-white hover:-translate-y-0.5',
  }[variant]
  const cls = base + styles + ' ' + className
  if (href) return <a href={href} className={cls} {...(external && href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{icon && <Icon name={icon} className="h-4 w-4" />}{children}</a>
  return <button type="button" onClick={onClick} className={cls}>{icon && <Icon name={icon} className="h-4 w-4" />}{children}</button>
}

export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-2xl border border-white/[0.08] bg-card shadow-soft transition duration-300 ${className}`}>{children}</div>
}

export function Badge({ children, tone = 'blue' }: { children: ReactNode; tone?: 'blue' | 'steel' | 'green' }) {
  const t = { blue: 'bg-royal/15 text-blue-300 border-royal/40', steel: 'bg-white/5 text-steel border-white/15', green: 'bg-emerald-500/10 text-emerald-300 border-emerald-400/30' }[tone]
  return <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${t}`}>{children}</span>
}
