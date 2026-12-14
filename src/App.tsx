import { Shell } from './components/Shell'
import { Home } from './components/Home'
import { Module } from './components/Module'
import { moduleById } from './data/organs'
import { useRoute } from './lib/router'

export default function App() {
  const route = useRoute()
  const m = route.page === 'module' ? moduleById(route.id) : undefined
  return (
    <Shell route={route}>
      {route.page === 'module' && m ? <Module key={m.id} m={m} tab={route.tab} sub={route.sub} /> : route.page === 'module' ? (
        <p className="py-20 text-center text-ink/80">That module does not exist. <a className="text-brand underline" href="#/">Back to the contents</a></p>
      ) : <Home />}
    </Shell>
  )
}
