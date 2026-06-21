// src/App.jsx
import { useState, useEffect } from 'react'
import FullScene from './experience/FullScene'
import FullUI from './ui/FullUI'
import ProjectDetail from './ui/ProjectDetail'
import CustomCursor from './ui/CustomCursor'
import { useScroll } from '@/hooks/useScroll'
import { ZONE_PORTAL, ZONE_TUNNEL, ZONE_PLATFORM } from '@/animation/useUnifiedCamera'
import './styles/globals.css'

export default function App() {
  const scrollProgress = useScroll(0.0003)
  const [scrollZone, setScrollZone] = useState('landing')
  const [activeSocial, setActiveSocial] = useState('x')
  const [activeProject, setActiveProject] = useState(null)

  // Track zone changes (cheap — only 4 states)
  useEffect(() => {
    let raf
    const check = () => {
      const p = scrollProgress.current
      const z = p < ZONE_PORTAL ? 'landing'
        : p < ZONE_TUNNEL ? 'portal'
          : p < ZONE_PLATFORM ? 'tunnel'
            : 'platform'
      setScrollZone(prev => prev !== z ? z : prev)
      raf = requestAnimationFrame(check)
    }
    raf = requestAnimationFrame(check)
    return () => cancelAnimationFrame(raf)
  }, [scrollProgress])

  return (
    <>
      <CustomCursor />

      <FullScene
        scrollProgress={scrollProgress}
        onProjectClick={setActiveProject}
        activeSocial={activeSocial}
      />

      <FullUI
        scrollZone={scrollZone}
        activeSocial={activeSocial}
        onSocialChange={setActiveSocial}
      />

      {activeProject && (
        <ProjectDetail
          project={activeProject}
          onClose={() => setActiveProject(null)}
        />
      )}
    </>
  )
}