import { useEffect, useState } from 'react'
import logo from '../assets/logo.jpg'
import { business, messages, ui, wa } from '../data/studioData'
import { Button, Icon } from './ui'

export default function Topbar() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 8)
    f(); window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])
  return (
    <header className={`sticky top-0 z-40 border-b transition ${scrolled ? 'border-white/10 bg-ink/80 backdrop-blur-xl' : 'border-transparent bg-ink/40 backdrop-blur'}`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <a href="#topo" className="flex items-center gap-3" aria-label="Studio SC Prime, início">
          <img src={logo} alt="Logotipo Studio SC, Samuel Costa" className="h-10 w-10 rounded-lg object-cover ring-1 ring-white/15" />
          <span className="hidden font-display text-sm font-extrabold tracking-tight sm:block">{business.name}</span>
        </a>
        <div className="flex items-center gap-2">
          <Button href={wa(messages.general)} variant="ghost" icon="wa" className="!px-3 sm:!px-5"><span className="hidden sm:inline">WhatsApp</span><span className="sr-only sm:hidden">WhatsApp</span></Button>
          <Button href={wa(messages.trial)} className="!px-3 text-xs sm:!px-5 sm:text-sm">{ui.ctaTrial}</Button>
        </div>
      </div>
      <nav aria-label="Breadcrumb" className="border-t border-white/5">
        <ol className="no-scrollbar mx-auto flex max-w-7xl items-center gap-2 overflow-x-auto whitespace-nowrap px-4 py-2 text-xs text-snow/60 sm:px-6">
          {ui.breadcrumb.map((b, i) => (
            <li key={b} className="flex items-center gap-2">
              {i > 0 && <span aria-hidden="true" className="text-white/25">/</span>}
              <span className={i === ui.breadcrumb.length - 1 ? 'font-semibold text-snow' : ''} aria-current={i === ui.breadcrumb.length - 1 ? 'page' : undefined}>{b}</span>
            </li>
          ))}
          <li className="ml-auto hidden items-center gap-1 text-steel sm:flex"><Icon name="pin" className="h-3.5 w-3.5" /> {business.neighborhood}</li>
        </ol>
      </nav>
    </header>
  )
}
