import { useState } from 'react'
import { motion, MotionConfig } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import Scene from './components/Scene'
import ModelSection from './components/ModelSection'
export default function App() {
  const [open, setOpen] = useState(false)
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches
  return (
    <MotionConfig reducedMotion="user">
      <header className="fixed inset-x-0 top-0 z-10 flex flex-wrap items-center justify-between gap-2 bg-ink/80 px-6 py-4 backdrop-blur">
        <a href="#top" className="wide text-lg">Pedal Power</a>
        <button className="sm:hidden" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
        <nav className={`${open ? 'flex' : 'hidden'} w-full flex-col gap-3 sm:flex sm:w-auto sm:flex-row sm:gap-8`}>
          <a href="#top" onClick={() => setOpen(false)}>Home</a>
          <a href="#model" onClick={() => setOpen(false)}>3D model</a>
        </nav>
      </header>
      <main>
        <section id="top" className="flex min-h-svh flex-col px-6 pt-24 md:px-12">
          <motion.h1 initial={{ opacity:0, y:40 }} animate={{ opacity:1, y:0 }} transition={{ duration:1 }} className="wide text-[clamp(3.2rem,12vw,11rem)]">PEDAL<br />POWER</motion.h1>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <p className="text-xl text-slate-300">Turning Mechanical Pressure Into Electrical Energy.</p>
            <a href="#model" className="rounded-full bg-volt px-6 py-3 font-bold text-ink hover:bg-leaf">EXPLORE THE TECHNOLOGY</a>
          </div>
          <div className="min-h-[45svh] flex-1"><Scene spin={!still} /></div>
        </section>
        <ModelSection />
      </main>
    </MotionConfig>
  )
}
