import { addons, messages, wa } from '../data/studioData'
import { Button, Card, Icon, Section } from './ui'

export default function Addons() {
  return (
    <Section id="complementos" eyebrow="Modalidades e acompanhamento" title="Aproveite nesta unidade" intro="Conheça as modalidades e opções de acompanhamento. Consulte dias, horários, valores e disponibilidade com a equipe.">
      <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 sm:mx-0 sm:px-0 lg:grid lg:grid-cols-3 lg:overflow-visible">
        {addons.map((addon) => (
          <Card key={addon.id} className="flex w-[82%] shrink-0 snap-start flex-col p-6 hover:-translate-y-1 hover:border-white/20 sm:w-[46%] lg:w-auto">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-royal/15 text-blue-300 ring-1 ring-royal/30"><Icon name={addon.icon} className="h-6 w-6" /></div>
            <h3 className="text-lg font-bold">{addon.title}</h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-snow/65">{addon.text}</p>
            <div className="mt-5 flex items-center justify-between gap-3">
              <span className="text-sm font-semibold text-steel">{addon.price ?? 'Consulte a equipe'}</span>
              <Button href={wa(messages.addon(addon.interest))} variant="ghost" icon="wa" className="!px-4">Tenho interesse</Button>
            </div>
          </Card>
        ))}
      </div>
    </Section>
  )
}
