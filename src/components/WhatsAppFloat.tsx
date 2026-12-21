import { messages, wa } from '../data/studioData'
import { Icon } from './ui'

export default function WhatsAppFloat() {
  return (
    <a href={wa(messages.general)} target="_blank" rel="noopener noreferrer" aria-label="Falar no WhatsApp"
      className="fixed bottom-4 right-4 z-40 flex h-14 items-center gap-2 rounded-full bg-[#25D366] px-4 font-semibold text-[#06210f] shadow-[0_12px_30px_-6px_rgba(37,211,102,0.55)] transition hover:scale-105 active:scale-95 sm:bottom-6 sm:right-6">
      <Icon name="wa" className="h-6 w-6" /><span className="hidden sm:inline">WhatsApp</span>
    </a>
  )
}
