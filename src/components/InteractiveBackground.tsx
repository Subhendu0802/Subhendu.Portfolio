import { useEffect, useRef } from 'react'
import './InteractiveBackground.css'

const LERP = 0.075
const LERP_SLOW = 0.035
const LERP_FAST = 0.12

export default function InteractiveBackground() {
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    let raf = 0
    let targetX = window.innerWidth / 2
    let targetY = window.innerHeight / 3
    let x = targetX
    let y = targetY
    let slowX = targetX
    let slowY = targetY
    let fastX = targetX
    let fastY = targetY

    const setVars = () => {
      root.style.setProperty('--pointer-x', `${x}px`)
      root.style.setProperty('--pointer-y', `${y}px`)
      root.style.setProperty('--orb-slow-x', `${slowX}px`)
      root.style.setProperty('--orb-slow-y', `${slowY}px`)
      root.style.setProperty('--orb-fast-x', `${fastX}px`)
      root.style.setProperty('--orb-fast-y', `${fastY}px`)
      root.style.setProperty('--grid-shift-x', `${(x / window.innerWidth - 0.5) * 28}px`)
      root.style.setProperty('--grid-shift-y', `${(y / window.innerHeight - 0.5) * 28}px`)
    }

    const lerp = (current: number, target: number, factor: number) =>
      current + (target - current) * factor

    const animate = () => {
      x = lerp(x, targetX, LERP)
      y = lerp(y, targetY, LERP)
      slowX = lerp(slowX, targetX, LERP_SLOW)
      slowY = lerp(slowY, targetY, LERP_SLOW)
      fastX = lerp(fastX, targetX, LERP_FAST)
      fastY = lerp(fastY, targetY, LERP_FAST)
      setVars()
      raf = requestAnimationFrame(animate)
    }

    const onMove = (event: MouseEvent) => {
      targetX = event.clientX
      targetY = event.clientY
    }

    const onLeave = () => {
      targetX = window.innerWidth / 2
      targetY = window.innerHeight / 3
    }

    setVars()
    raf = requestAnimationFrame(animate)
    window.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseleave', onLeave)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseleave', onLeave)
    }
  }, [])

  return (
    <div ref={rootRef} className="interactive-bg" aria-hidden="true">
      <div className="interactive-bg__base" />
      <div className="interactive-bg__grid" />
      <div className="interactive-bg__orb interactive-bg__orb--cyan" />
      <div className="interactive-bg__orb interactive-bg__orb--violet" />
      <div className="interactive-bg__orb interactive-bg__orb--emerald" />
      <div className="interactive-bg__spotlight" />
      <div className="interactive-bg__noise" />
    </div>
  )
}
