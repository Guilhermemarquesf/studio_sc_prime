import logo from '../assets/logo.jpg'
import { business, hours, messages, services, tour, wa } from '../data/studioData'
import { Badge, Button, Card, Icon } from './ui'

export default function Hero() {
  return (
    <section id="topo" className="grain">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 pb-12 pt-8 sm:px-6 lg:grid-cols-[1.45fr_1fr] lg:gap-10 lg:pb-20 lg:pt-12">
        <div className="fade-up min-w-0">
          <div className="mb-5 flex flex-wrap items-center gap-2">
            <Badge tone="steel">Unidade Centro</Badge>
            <Badge tone="blue">{business.city}-{business.state}</Badge>
          </div>
          <h1 className="text-4xl font-extrabold leading-[1.05] sm:text-6xl">
            <span className="bg-gradient-to-r from-steel via-white to-royal bg-clip-text text-transparent">{business.slogan}</span>
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-snow/70">
            Treine em um ambiente tranquilo, com atendimento personalizado. Vem para o Studio SC!
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button href={wa(messages.trial)} icon="wa">Agendar aula experimental</Button>
            <Button href="#planos" variant="ghost" external={false} icon="arrow">Conhecer os planos</Button>
          </div>

          <div className="relative mt-8 min-h-[300px] overflow-hidden rounded-2xl border border-white/[0.08] bg-[#08090b] shadow-soft sm:min-h-[390px]">
            <div className="slot-pattern absolute inset-0 opacity-60" />
            <div className="absolute -left-16 -top-20 h-72 w-72 rounded-full bg-royal/20 blur-3xl" />
            <div className="absolute -bottom-28 -right-20 h-80 w-80 rounded-full bg-steel/10 blur-3xl" />
            <div className="relative flex min-h-[300px] flex-col items-center justify-center px-6 py-10 text-center sm:min-h-[390px]">
              <img src={logo} alt="Logotipo Studio SC, Samuel Costa" className="h-40 w-40 rounded-2xl object-cover ring-1 ring-white/15 shadow-soft sm:h-52 sm:w-52" />
              <p className="mt-5 font-display text-lg font-bold tracking-wide">{business.name}</p>
              <p className="mt-1 text-sm text-snow/60">{business.neighborhood} · {business.city}-{business.state}</p>
            </div>
          </div>

          <p className="mt-2 text-right text-xs text-snow/50">Instagram · {business.instagram}</p>

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {services.map((service) => (
              <Card key={service.id} className="p-4 hover:-translate-y-1 hover:border-white/20">
                <p className="text-xs text-steel/70">{service.meta}</p>
                <h3 className="mt-1 text-base font-bold">{service.name}</h3>
                <p className="mt-1 text-xs italic text-snow/55">{service.tagline}</p>
                <p className="mt-3 text-sm leading-relaxed text-snow/70">{service.text}</p>
                <a href={wa(messages.service(service.name))} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-blue-300 hover:text-white">
                  Consultar <Icon name="arrow" className="h-4 w-4" />
                </a>
              </Card>
            ))}
          </div>
        </div>

        <aside className="lg:sticky lg:top-32 lg:self-start" aria-label="Informações da unidade">
          <Card className="overflow-hidden backdrop-blur">
            <div className="border-b border-white/[0.08] bg-gradient-to-br from-royal/20 to-transparent p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-steel/80">{business.promo.label}</p>
              <p className="mt-1 font-display text-4xl font-extrabold">{business.promo.value}</p>
              <p className="mt-2 inline-block rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-medium text-steel">{business.promo.seal}</p>
            </div>
            <div className="space-y-5 p-5">
              <div>
                <h3 className="mb-2 flex items-center gap-2 text-sm font-bold"><Icon name="clock" className="h-4 w-4 text-royal" /> Horário de funcionamento</h3>
                <ul className="space-y-1.5 text-sm">
                  {hours.map((hour) => (
                    <li key={hour.label} className="flex justify-between gap-3 border-b border-white/5 pb-1.5 last:border-0">
                      <span className="text-snow/70">{hour.label}</span><span className="text-right font-semibold">{hour.value}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="mb-2 flex items-center gap-2 text-sm font-bold"><Icon name="pin" className="h-4 w-4 text-royal" /> Endereço</h3>
                <p className="text-sm text-snow/70">{business.address}<br />{business.neighborhood}, {business.city}-{business.state}</p>
                <Button href={business.mapsUrl} variant="ghost" icon="route" className="mt-3 w-full">Ver rota</Button>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                <h3 className="text-sm font-bold">{tour.title}</h3>
                <p className="mt-1 text-sm text-snow/65">{tour.text}</p>
                <Button href={wa(messages.tour)} variant="steel" className="mt-3 w-full">{tour.cta}</Button>
              </div>
              <Button href={wa(messages.trial)} icon="wa" className="w-full !py-3.5 text-base">Agendar aula experimental</Button>
            </div>
          </Card>
        </aside>
      </div>
    </section>
  )
}
