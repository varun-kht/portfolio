// src/App.jsx
import { useState } from 'react'
import UnifiedScene from './experience/UnifiedScene'
import LandingUI from './ui/LandingUI'
import ProjectDetail from './ui/ProjectDetail'
import SocialTabs from './ui/SocialTabs'
import CustomCursor from './ui/CustomCursor'
import { useScroll } from '@/hooks/useScroll'
import { useMouse } from '@/hooks/useMouse'
import { SOCIALS } from '@/data/socials'
import './styles/globals.css'

export default function App() {
  const scrollProgress = useScroll(0.00025) // Smooth universal scroll
  const mouse = useMouse()

  const [activeProject, setActiveProject] = useState(null)
  const [activeSocial, setActiveSocial] = useState('x')

  return (
    <>
      <CustomCursor />

      {/* The Single Unified 3D Canvas */}
      <UnifiedScene
        scrollProgress={scrollProgress}
        mouse={mouse.smooth}
        activeSocial={activeSocial}
        onProjectClick={setActiveProject}
      />

      {/* UI Elements overlaid on the single canvas */}
      <LandingUI scrollProgress={scrollProgress} />

      <SocialTabs
        socials={SOCIALS}
        active={activeSocial}
        onChange={setActiveSocial}
        scrollProgress={scrollProgress}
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