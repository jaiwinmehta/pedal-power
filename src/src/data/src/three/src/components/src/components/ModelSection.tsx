import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Scene from './Scene'
import { parts, type PartId } from '../data/parts'
export default function ModelSection() {
  const [id, setId] = useState<PartId>('piezo')
  const [exploded, setExploded] = useState(false)
  const [spin, setSpin] = useState(true)
  const part = parts.find(p => p.id === id)!
  const btn = 'rounded-full border border-volt/50 px-4 py-2 hover:bg-volt/15'
  return (
    <section id="model" className="min-h-svh bg-navy px-6 py-24 md:px-12">
      <h2 className="wide text-4xl md:text-6xl">Inside the machine</h2>
      <p className="mt-4 max-w-xl text-slate-300">Drag to rotate, scroll or pinch to zoom, and select a part to learn what it does.</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <button className={btn} aria-pressed={exploded} onClick={() => setExploded(!exploded)}>{exploded ? 'Assemble' : 'Explode view'}</button>
        <button className={btn} aria-pressed={!spin} onClick={() => setSpin(!spin)}>{spin ? 'Pause pedals' : 'Run pedals'}</button>
      </div>
      <div className="mt-6 grid gap-8 lg:grid-cols-[2fr_1fr]">
        <div className="h-[65svh]"><Scene zoom exploded={exploded} spin={spin} selected={id} onSelect={setId} /></div>
        <div>
          <div className="flex flex-wrap gap-2">{parts.map(p =>
            <button key={p.id} onClick={() => setId(p.id)} aria-pressed={p.id === id} className={`rounded-md px-3 py-1.5 text-sm ${p.id === id ? 'bg-volt text-ink' : 'bg-white/10'}`}>{p.name}</button>)}
          </div>
          <AnimatePresence mode="wait">
            <motion.div key={id} initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }} className="mt-8">
              <h3 className="text-2xl font-bold">{part.name}</h3>
              <p className="mt-2 text-leaf">{part.role}</p>
              <p className="mt-3 text-slate-300">{part.science}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
