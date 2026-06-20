// src/experience/SceneCamera.jsx
import { useScrollCamera } from '@/animation/useScrollCamera'
export default function SceneCamera({ scrollProgress, mouse }) {
  useScrollCamera(scrollProgress, mouse)
  return null
}
