import logo from '../assets/logo.jpg'
import { business, hours, messages, ui, wa } from '../data/studioData'
import { Button, Card, Icon, Section } from './ui'

export default function Location() {
  return (
    <>
      <Section id="local" eyebrow="Localização" title="Venha treinar no Centro de Esmeraldas">
        <div className="grid gap-5 lg:grid-cols-[1.3fr_1fr]">
          <div className="overflow-hidden rounded-2xl border border-white/[0.08] shadow-soft">
            <iframe title="Mapa do Studio SC Prime" src={business.mapsEmbed} loading="lazy" className="h-72 w-full border-0 grayscale invert-[0.9] contrast-[0.9] sm:h-96" referrerPolicy="no-referrer-when-downgrade" />
          </div>
          <Card className="flex flex-col p-6">
            <h3 className="font-display text-xl font-bold">{business.name}</h3>
            <p className="mt-3 flex gap-2 text-sm text-snow/70"><Icon name="pin" className="mt-0.5 h-4 w-4 shrink-0 text-royal" />{business.addressFull}</p>
            <ul className="mt-4 space-y-1.5 text-sm">{hours.map((h) => <li key={h.label} className="flex justify-between gap-3"><span className="text-snow/60">{h.label}</span><span className="font-semibold">{h.value}</span></li>)}</ul>
            <div className="mt-6 grid gap-3">
              <Button href={business.mapsUrl} variant="ghost" icon="route">Ver rota</Button>
              <Button href={wa(messages.general)} icon="wa">Falar no WhatsApp</Button>
            </div>
            <p className="mt-5 rounded-xl border border-white/10 bg-white/[0.03] p-3 text-xs text-snow/55">{business.slogan}</p>
          </Card>
        </div>
      </Section>
      <footer className="border-t border-white/[0.08] bg-[#050608]">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-3"><img src={logo} alt="Logotipo Studio SC" className="h-12 w-12 rounded-lg ring-1 ring-white/15" /><div><p className="font-display font-extrabold">{business.name}</p><p className="text-xs text-steel/70">{business.owner}</p></div></div>
            <p className="mt-4 text-sm text-snow/60">{business.slogan}</p>
          </div>
          <nav aria-label="Links do rodapé"><h4 className="mb-3 text-sm font-bold">Navegue</h4><ul className="grid grid-cols-2 gap-2 text-sm text-snow/65">{ui.footerLinks.map((l) => <li key={l.href}><a href={l.href} className="hover:text-white">{l.label}</a></li>)}</ul></nav>
          <div className="text-sm text-snow/65">
            <h4 className="mb-3 text-sm font-bold text-snow">Contato</h4>
            <p>{business.addressFull}</p>
            <p className="mt-2">WhatsApp: <a className="text-blue-300 hover:text-white" href={wa(messages.general)} target="_blank" rel="noopener noreferrer">{business.whatsappDisplay}</a></p>
            <p className="mt-2">Instagram: <span className="text-blue-300">{business.instagram}</span></p>
          </div>
        </div>
        <div className="border-t border-white/5 px-4 py-5 text-center text-xs text-snow/45">{ui.disclaimer}<br />© {business.name}. Todos os direitos reservados.</div>
      </footer>
    </>
  )
}
