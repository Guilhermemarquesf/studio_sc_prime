import Topbar from './components/Topbar'
import Hero from './components/Hero'
import Plans from './components/Plans'
import Addons from './components/Addons'
import Areas from './components/Areas'
import Schedule from './components/Schedule'
import Team from './components/Team'
import Editorial from './components/Editorial'
import Location from './components/Location'
import WhatsAppFloat from './components/WhatsAppFloat'

export default function App() {
  return (
    <div className="min-h-screen bg-ink">
      <Topbar />
      <main>
        <Hero />
        <Plans />
        <Addons />
        <Areas />
        <Schedule />
        <Team />
        <Editorial />
        <Location />
      </main>
      <WhatsAppFloat />
    </div>
  )
}
