import logo from '../assets/logo.jpg'
import { messages, team, wa } from '../data/studioData'
import { Button, Card, Section } from './ui'

export default function Team() {
  const member = team[0]
  return (
    <Section id="equipe" eyebrow="Studio SC Prime" title="Samuel Costa" intro="Conheça o Studio SC Prime e fale com a equipe sobre planos, treinos e modalidades.">
      <Card className="grid overflow-hidden md:grid-cols-[minmax(240px,0.8fr)_1.2fr]">
        <div className="slot-pattern flex min-h-64 items-center justify-center bg-[#08090b] p-8">
          <img src={logo} alt="Logotipo Studio SC, Samuel Costa" className="h-48 w-48 rounded-2xl object-cover ring-1 ring-white/15 shadow-soft" />
        </div>
        <div className="flex flex-col justify-center p-6 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-blue-300">{member.focus}</p>
          <h3 className="mt-2 text-2xl font-extrabold">{member.name}</h3>
          <p className="mt-1 text-sm text-steel/70">{member.role}</p>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-snow/65">{member.text}</p>
          <Button href={wa(messages.general)} icon="wa" className="mt-6 w-full sm:w-fit">Falar com o Studio SC</Button>
        </div>
      </Card>
    </Section>
  )
}
