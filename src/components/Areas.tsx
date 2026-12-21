import { areas, structure } from '../data/studioData'
import { Card, Icon, Section } from './ui'

function Strip({ title, items }: { title: string; items: { title: string; text: string; icon: string }[] }) {
  return (
    <div>
      <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-steel/80">{title}</h3>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {items.map((it) => (
          <Card key={it.title} className="p-4 hover:-translate-y-1 hover:border-royal/50 sm:p-5">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-white/5 text-steel"><Icon name={it.icon} /></div>
            <h4 className="text-sm font-bold sm:text-base">{it.title}</h4>
            <p className="mt-1 text-xs leading-relaxed text-snow/60 sm:text-sm">{it.text}</p>
          </Card>
        ))}
      </div>
    </div>
  )
}

export default function Areas() {
  return (
    <Section id="estrutura" eyebrow="Áreas e estrutura" title="Aqui você treina com estrutura de verdade">
      <div className="space-y-10"><Strip title="Áreas" items={areas} /><Strip title="Atendimento" items={structure} /></div>
    </Section>
  )
}
