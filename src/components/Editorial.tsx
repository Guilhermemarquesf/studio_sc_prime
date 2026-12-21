import { useEffect, useState } from 'react'
import { Article, articles, messages, routine, wa } from '../data/studioData'
import { Button, Card, Icon, Section } from './ui'

function Modal({ a, onClose }: { a: Article; onClose: () => void }) {
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', k)
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', k); document.body.style.overflow = '' }
  }, [onClose])
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-0 backdrop-blur-sm sm:items-center sm:p-6" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-label={a.title} onClick={(e) => e.stopPropagation()} className="pop max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl border border-white/10 bg-card p-6 shadow-soft sm:rounded-3xl sm:p-8">
        <div className="mb-4 flex items-start justify-between gap-4">
          <div><p className="text-xs font-semibold uppercase tracking-widest text-blue-300">{a.tag}</p><h3 className="mt-2 text-2xl font-extrabold">{a.title}</h3></div>
          <button autoFocus onClick={onClose} aria-label="Fechar" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 hover:bg-white/10"><Icon name="close" className="h-4 w-4" /></button>
        </div>
        <div className="space-y-3 text-[15px] leading-relaxed text-snow/80">{a.body.map((p, i) => <p key={i}>{p}</p>)}</div>
        <Button href={wa(messages.article(a.title))} icon="wa" className="mt-6 w-full">Conversar com a equipe</Button>
      </div>
    </div>
  )
}

export default function Editorial() {
  const [open, setOpen] = useState<Article | null>(null)
  return (
    <Section id="guias" eyebrow="Ecossistema e conteúdo" title={routine.title} intro={routine.text}>
      <ol className="mb-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {routine.steps.map((s) => (
          <li key={s.n}><Card className="h-full p-5"><span className="font-display text-3xl font-extrabold text-royal/80">{s.n}</span><h3 className="mt-2 font-bold">{s.title}</h3><p className="mt-1 text-sm text-snow/60">{s.text}</p></Card></li>
        ))}
      </ol>
      <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-steel/80">Guias rápidos</h3>
      <div className="no-scrollbar -mx-4 flex snap-x gap-4 overflow-x-auto px-4 pb-4 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-3">
        {articles.map((a) => (
          <button key={a.id} onClick={() => setOpen(a)} className="group w-[80%] shrink-0 snap-start text-left sm:w-auto">
            <Card className="flex h-full flex-col p-5 group-hover:-translate-y-1 group-hover:border-royal/50">
              <span className="text-xs font-semibold uppercase tracking-widest text-blue-300">{a.tag}</span>
              <h4 className="mt-2 text-lg font-bold leading-snug">{a.title}</h4>
              <p className="mt-2 flex-1 text-sm text-snow/60">{a.summary}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-steel group-hover:text-white">Ler guia <Icon name="arrow" className="h-4 w-4" /></span>
            </Card>
          </button>
        ))}
      </div>
      {open && <Modal a={open} onClose={() => setOpen(null)} />}
    </Section>
  )
}
