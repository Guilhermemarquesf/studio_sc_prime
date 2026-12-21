import { KeyboardEvent, useRef, useState } from 'react'
import { classes, dayWindows, messages, scheduleNote, weekDays, weekDaysLong, wa } from '../data/studioData'
import { Button, Card, Icon, Section } from './ui'

export default function Schedule() {
  const [day, setDay] = useState((new Date().getDay() + 6) % 7)
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])

  const onKey = (index: number, event: KeyboardEvent<HTMLButtonElement>) => {
    let next: number | undefined
    if (event.key === 'ArrowRight') next = (index + 1) % weekDays.length
    if (event.key === 'ArrowLeft') next = (index + weekDays.length - 1) % weekDays.length
    if (event.key === 'Home') next = 0
    if (event.key === 'End') next = weekDays.length - 1
    if (next !== undefined) {
      event.preventDefault()
      setDay(next)
      tabRefs.current[next]?.focus()
    }
  }

  return (
    <Section id="grade" eyebrow="Horários e modalidades" title="Consulte o funcionamento da unidade" intro="Selecione um dia para ver o horário informado. Os horários das modalidades são confirmados com a equipe.">
      <div role="tablist" aria-label="Dias da semana" className="no-scrollbar mb-6 flex gap-2 overflow-x-auto pb-1">
        {weekDays.map((weekday, index) => (
          <button
            key={weekday}
            ref={(element) => { tabRefs.current[index] = element }}
            role="tab"
            id={`tab-${index}`}
            aria-selected={day === index}
            aria-controls="painel-dia"
            tabIndex={day === index ? 0 : -1}
            onClick={() => setDay(index)}
            onKeyDown={(event) => onKey(index, event)}
            className={`min-h-[44px] min-w-[64px] flex-1 rounded-xl border px-4 py-2.5 text-sm font-bold transition active:scale-95 ${day === index ? 'border-royal bg-royal text-white shadow-glow' : 'border-white/10 bg-card text-snow/70 hover:border-white/30 hover:text-white'}`}
          >
            {weekday}
          </button>
        ))}
      </div>
      <div id="painel-dia" role="tabpanel" aria-labelledby={`tab-${day}`} key={day} className="pop">
        <Card className="flex flex-col items-center px-6 py-10 text-center sm:py-12">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-white/5 text-steel"><Icon name="clock" className="h-7 w-7" /></div>
          <h3 className="font-display text-xl font-bold">{weekDaysLong[day]}</h3>
          <p className="mt-2 text-sm text-snow/65">Horário de funcionamento</p>
          <p className="mt-1 text-lg font-semibold text-blue-200">{dayWindows[day]}</p>
          {day === 6 && <p className="mt-2 text-xs text-snow/50">Confirme o horário de domingo com a equipe.</p>}
        </Card>
      </div>

      <h3 className="mb-4 mt-8 text-sm font-semibold uppercase tracking-[0.2em] text-steel/80">Modalidades</h3>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {classes.map((item) => (
          <Card key={item.id} className="flex flex-col p-5 hover:border-white/20">
            <div className="flex items-start justify-between gap-3">
              <h4 className="text-base font-bold">{item.name}</h4>
              <span className="shrink-0 rounded-md bg-royal/15 px-2 py-1 text-xs font-semibold text-blue-300">Horário sob consulta</span>
            </div>
            <p className="mt-2 flex-1 text-sm text-snow/60">{item.text}</p>
            <Button href={wa(messages.classTime(item.name))} variant="ghost" icon="wa" className="mt-4 w-full">Consultar horários</Button>
          </Card>
        ))}
      </div>
      <p className="mt-6 text-xs text-snow/50">{scheduleNote}</p>
    </Section>
  )
}
