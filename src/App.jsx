// src/App.jsx
import { useState } from 'react'
import LandingScene   from './experience/landing/LandingScene'
import Experience     from './experience/Experience'
import SocialPlatform from './experience/platform/SocialPlatform'
import LandingUI      from './ui/LandingUI'
import ProjectDetail  from './ui/ProjectDetail'
import Overlay        from './ui/Overlay'
import CustomCursor   from './ui/CustomCursor'
import './styles/globals.css'

export default function App() {
  const [phase, setPhase]               = useState('landing')
  const [activeProject, setActiveProject] = useState(null)
  const [fading, setFading]             = useState(false)

  const transition = (nextPhase) => {
    setFading(true)
    setTimeout(() => { setPhase(nextPhase); setFading(false) }, 900)
  }

  return (
    <>
      <CustomCursor />

      {phase === 'landing' && (
        <>
          <LandingScene onProjectClick={setActiveProject} />
          <LandingUI onEnter={() => transition('tunnel')} />
        </>
      )}

      {phase === 'tunnel' && (
        <>
          <Experience onComplete={() => transition('platform')} />
          <Overlay />
        </>
      )}

      {phase === 'platform' && <SocialPlatform />}

      {activeProject && (
        <ProjectDetail
          project={activeProject}
          onClose={() => setActiveProject(null)}
        />
      )}

      <div style={{
        position:'fixed', inset:0, background:'#000',
        opacity: fading ? 1 : 0, pointerEvents:'none',
        transition:'opacity 0.9s ease', zIndex:9999,
      }} />
    </>
  )
}
