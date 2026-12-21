import { messages, plans, plansNote, wa } from '../data/studioData'
import { Badge, Button, Card, Section } from './ui'

export default function Plans() {
  return (
    <Section id="planos" eyebrow="Planos" title="Conheça os planos desta unidade" intro="Encontre a opção que combina com você. Valores, inclusões e disponibilidade são confirmados diretamente com a equipe.">
      <div className="grid items-stretch gap-5 lg:grid-cols-3">
        {plans.map((plan) => (
          <Card key={plan.id} className={`relative flex flex-col p-6 hover:-translate-y-1 ${plan.featured ? 'border-royal/60 bg-gradient-to-b from-[#12192b] to-card shadow-glow lg:-my-4 lg:py-10' : 'hover:border-white/20'}`}>
            {plan.badge && <div className="absolute -top-3 left-6"><Badge tone="blue">{plan.badge}</Badge></div>}
            <h3 className="text-xl font-extrabold">{plan.name}</h3>
            <p className="mt-2 min-h-[48px] text-sm leading-relaxed text-snow/65">{plan.tagline}</p>
            <div className="mt-5 border-y border-white/[0.08] py-5">
              <p className={`font-display ${plan.price ? 'text-2xl' : 'text-3xl'} font-extrabold`}>{plan.price ?? 'Sob consulta'}</p>
              <p className="mt-1 text-sm text-steel/80">{plan.priceNote}</p>
            </div>
            <p className="mt-5 flex-1 text-sm leading-relaxed text-snow/65">
              Converse com a equipe para confirmar valores, condições e os detalhes deste plano.
            </p>
            <Button href={wa(messages.plan(plan.name))} variant={plan.featured ? 'primary' : 'ghost'} icon="wa" className="mt-7 w-full">{plan.cta}</Button>
          </Card>
        ))}
      </div>
      <p className="mt-8 text-center text-xs text-snow/50">{plansNote}</p>
    </Section>
  )
}
