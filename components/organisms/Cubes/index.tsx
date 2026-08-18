'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import './Cubes.css'

interface CachedCube {
  el: HTMLElement
  row: number
  col: number
  faces: HTMLElement[]
  active: boolean
}

interface CubesProps {
  gridCols?: number
  gridRows?: number
  maxAngle?: number
  radius?: number
  cellGap?: number | { col?: number; row?: number }
  borderStyle?: string
  faceColor?: string
  rippleColor?: string
  rippleSpeed?: number
  autoAnimate?: boolean
  rippleOnClick?: boolean
}

const Cubes = ({
  gridCols = 16,
  gridRows = 10,
  maxAngle = 50,
  radius = 3.5,
  cellGap = 16,
  borderStyle,
  faceColor,
  rippleColor,
  rippleSpeed = 2.2,
  autoAnimate = true,
  rippleOnClick = true,
}: CubesProps) => {
  const [mounted, setMounted] = useState(false)
  const [theme, setTheme] = useState<'dark' | 'light'>('dark')
  const sceneRef = useRef<HTMLDivElement>(null)
  const cubesRef = useRef<CachedCube[]>([])
  const rafRef = useRef<number | null>(null)
  const idleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const userActiveRef = useRef(false)
  const isRipplingRef = useRef(false)
  const simPosRef = useRef({ x: 0, y: 0 })
  const simTargetRef = useRef({ x: 0, y: 0 })
  const simRAFRef = useRef<number | null>(null)
  const lastIdleTickRef = useRef(0)

  useEffect(() => {
    setMounted(true)
    const getInitialTheme = () => {
      if (typeof document !== 'undefined' && document.documentElement.dataset.theme) {
        return document.documentElement.dataset.theme as 'dark' | 'light'
      }
      if (typeof localStorage !== 'undefined') {
        const stored = localStorage.getItem('theme') as 'dark' | 'light' | null
        if (stored) return stored
      }
      return 'dark'
    }
    setTheme(getInitialTheme())

    const observer = new MutationObserver(() => {
      const updated = document.documentElement.dataset.theme as 'dark' | 'light' | undefined
      if (updated) {
        setTheme(updated)
      }
    })
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
    return () => observer.disconnect()
  }, [])

  const isDark = theme === 'dark'
  const resolvedBorderStyle =
    borderStyle ?? (isDark ? '1px solid rgba(0, 255, 136, 0.25)' : '1px solid rgba(0, 148, 77, 0.3)')
  const resolvedFaceColor =
    faceColor ?? (isDark ? 'rgba(12, 20, 15, 0.5)' : 'rgba(236, 230, 218, 0.55)')
  const resolvedRippleColor = rippleColor ?? (isDark ? '#00ff88' : '#00944d')
  const defaultBorderColor = resolvedBorderStyle.split(' ')[2] || resolvedBorderStyle

  const colGap =
    typeof cellGap === 'number'
      ? `${cellGap}px`
      : cellGap?.col !== undefined
      ? `${cellGap.col}px`
      : '16px'
  const rowGap =
    typeof cellGap === 'number'
      ? `${cellGap}px`
      : cellGap?.row !== undefined
      ? `${cellGap.row}px`
      : '16px'

  // Precompute DOM nodes & cache for fast animation
  const buildCubeCache = useCallback(() => {
    if (!sceneRef.current) return
    const nodes = Array.from(sceneRef.current.querySelectorAll<HTMLElement>('.cube'))
    cubesRef.current = nodes.map((el) => ({
      el,
      row: +(el.dataset.row || 0),
      col: +(el.dataset.col || 0),
      faces: Array.from(el.querySelectorAll<HTMLElement>('.cube-face')),
      active: false,
    }))
  }, [])

  // Spotlight flashlight tilt & circular reveal
  const tiltAt = useCallback(
    (rowCenter: number, colCenter: number) => {
      if (isRipplingRef.current) return
      const cubes = cubesRef.current

      for (let i = 0; i < cubes.length; i++) {
        const cube = cubes[i]
        const dist = Math.hypot(cube.row - rowCenter, cube.col - colCenter)

        if (dist <= radius) {
          const pct = Math.max(0, 1 - dist / radius)
          const angle = pct * maxAngle
          const dx = colCenter - cube.col
          const dy = rowCenter - cube.row
          const rotX = -dy * (angle / (radius || 1))
          const rotY = dx * (angle / (radius || 1))
          const targetOpacity = Math.min(0.4, Math.pow(pct, 0.8) * 0.45)
          const targetScale = 0.75 + pct * 0.35
          const targetZ = pct * 28

          gsap.to(cube.el, {
            rotationX: rotX,
            rotationY: rotY,
            scale: targetScale,
            opacity: targetOpacity,
            z: targetZ,
            duration: 0.22,
            ease: 'power2.out',
            overwrite: 'auto',
          })
          cube.active = true
        } else if (cube.active) {
          gsap.to(cube.el, {
            rotationX: 0,
            rotationY: 0,
            scale: 0.65,
            opacity: 0,
            z: 0,
            duration: 0.45,
            ease: 'power3.out',
            overwrite: 'auto',
          })
          cube.active = false
        }
      }
    },
    [radius, maxAngle],
  )

  const onPointerMove = useCallback(
    (e: PointerEvent | MouseEvent) => {
      userActiveRef.current = true
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current)

      if (!sceneRef.current) return
      const rect = sceneRef.current.getBoundingClientRect()
      if (!rect.width || !rect.height) return
      const cellW = rect.width / gridCols
      const cellH = rect.height / gridRows
      const colCenter = (e.clientX - rect.left) / cellW
      const rowCenter = (e.clientY - rect.top) / cellH

      if (rafRef.current) cancelAnimationFrame(rafRef.current)
      rafRef.current = requestAnimationFrame(() => tiltAt(rowCenter, colCenter))

      idleTimerRef.current = setTimeout(() => {
        userActiveRef.current = false
      }, 3000)
    },
    [gridCols, gridRows, tiltAt],
  )

  const resetAll = useCallback(() => {
    if (isRipplingRef.current) return
    const cubes = cubesRef.current
    for (let i = 0; i < cubes.length; i++) {
      const cube = cubes[i]
      if (!cube.active) continue
      gsap.to(cube.el, {
        rotationX: 0,
        rotationY: 0,
        scale: 0.65,
        opacity: 0,
        z: 0,
        duration: 0.45,
        ease: 'power3.out',
        overwrite: 'auto',
      })
      cube.active = false
    }
  }, [])

  // Smooth single-radius travelling wave shockwave
  const triggerShockwave = useCallback(
    (
      colHit: number,
      rowHit: number,
      glowColor = resolvedRippleColor,
      baseFace = resolvedFaceColor,
      baseBorder = defaultBorderColor,
    ) => {
      isRipplingRef.current = true

      // Group cubes strictly into discrete concentric integer radius rings
      const rings: Record<number, CachedCube[]> = {}
      let maxRing = 0

      cubesRef.current.forEach((cube) => {
        const dist = Math.hypot(cube.row - rowHit, cube.col - colHit)
        const ring = Math.round(dist)
        if (ring > maxRing) maxRing = ring
        if (!rings[ring]) rings[ring] = []
        rings[ring].push(cube)
      })

      // Single active ring step interval: each ring lives only for this brief interval
      const ringStep = 0.12 / Math.max(1, rippleSpeed * 0.7)
      const ringKeys = Object.keys(rings).map(Number).sort((a, b) => a - b)

      ringKeys.forEach((ring) => {
        const currentRingCubes = rings[ring]
        const ringFaces = currentRingCubes.flatMap((c) => c.faces)
        const ringElements = currentRingCubes.map((c) => c.el)

        const startDelay = ring * ringStep
        const fadeDelay = startDelay + ringStep * 0.85

        // 1. Turn ON current ring (scale up, glow accent)
        gsap.to(ringElements, {
          opacity: 1,
          scale: 1.12,
          z: 24,
          rotationX: (Math.random() - 0.5) * 20,
          rotationY: (Math.random() - 0.5) * 20,
          duration: ringStep * 0.75,
          delay: startDelay,
          ease: 'power2.out',
          overwrite: 'auto',
        })

        gsap.to(ringFaces, {
          backgroundColor: glowColor,
          borderColor: glowColor,
          duration: ringStep * 0.75,
          delay: startDelay,
          ease: 'power2.out',
        })

        // 2. Immediately turn OFF current ring so only 1 ring is active at a time
        gsap.to(ringFaces, {
          backgroundColor: baseFace,
          borderColor: baseBorder,
          duration: ringStep * 1.1,
          delay: fadeDelay,
          ease: 'power3.out',
        })

        gsap.to(ringElements, {
          opacity: 0,
          scale: 0.65,
          rotationX: 0,
          rotationY: 0,
          z: 0,
          duration: ringStep * 1.1,
          delay: fadeDelay,
          ease: 'power3.out',
        })
      })

      const totalTime = (maxRing + 1) * ringStep + 0.3
      setTimeout(() => {
        isRipplingRef.current = false
        cubesRef.current.forEach((cube) => {
          cube.active = false
        })
      }, totalTime * 1000)
    },
    [resolvedRippleColor, resolvedFaceColor, defaultBorderColor, rippleSpeed],
  )

  const onClick = useCallback(
    (e: MouseEvent | TouchEvent) => {
      if (!rippleOnClick || !sceneRef.current) return
      const rect = sceneRef.current.getBoundingClientRect()
      if (!rect.width || !rect.height) return
      const cellW = rect.width / gridCols
      const cellH = rect.height / gridRows

      const clientX = 'clientX' in e ? e.clientX : (e.touches && e.touches[0]?.clientX) || 0
      const clientY = 'clientY' in e ? e.clientY : (e.touches && e.touches[0]?.clientY) || 0

      const colHit = (clientX - rect.left) / cellW
      const rowHit = (clientY - rect.top) / cellH

      triggerShockwave(colHit, rowHit)
    },
    [rippleOnClick, gridCols, gridRows, triggerShockwave],
  )

  // Listen to Theme Toggle Event: Smooth standard radii shockwave from toggle location
  useEffect(() => {
    if (!mounted) return

    const onThemeWave = (e: Event) => {
      const customEvent = e as CustomEvent<{
        targetTheme: 'dark' | 'light'
        originX?: number
        originY?: number
      }>
      const { targetTheme, originX = window.innerWidth / 2, originY = 40 } = customEvent.detail || {}

      if (!sceneRef.current) return
      const rect = sceneRef.current.getBoundingClientRect()
      if (!rect.width || !rect.height) return
      const cellW = rect.width / gridCols
      const cellH = rect.height / gridRows

      const colHit = (originX - rect.left) / cellW
      const rowHit = (originY - rect.top) / cellH

      const isTargetDark = targetTheme === 'dark'
      const targetFaceColor = isTargetDark ? 'rgba(12, 20, 15, 0.9)' : 'rgba(236, 230, 218, 0.92)'
      const targetBorderColor = isTargetDark ? 'rgba(0, 255, 136, 0.65)' : 'rgba(0, 148, 77, 0.7)'
      const waveGlow = isTargetDark ? '#00ff88' : '#00944d'

      triggerShockwave(colHit, rowHit, waveGlow, targetFaceColor, targetBorderColor)
    }

    window.addEventListener('theme-wave-toggle', onThemeWave)
    return () => {
      window.removeEventListener('theme-wave-toggle', onThemeWave)
    }
  }, [mounted, gridCols, gridRows, triggerShockwave])

  // Build cache reliably when mounted and whenever grid dimensions change
  useEffect(() => {
    if (!mounted) return
    const timer = setTimeout(() => {
      buildCubeCache()
      // Initial gentle spotlight at center
      tiltAt(gridRows / 2, gridCols / 2)
      setTimeout(() => {
        resetAll()
      }, 1200)
    }, 50)
    return () => clearTimeout(timer)
  }, [mounted, buildCubeCache, gridCols, gridRows, tiltAt, resetAll])

  // Throttled 30fps idle subtle wander
  useEffect(() => {
    if (!autoAnimate || !mounted) return
    simPosRef.current = { x: Math.random() * gridCols, y: Math.random() * gridRows }
    simTargetRef.current = { x: Math.random() * gridCols, y: Math.random() * gridRows }
    const speed = 0.018
    const frameInterval = 1000 / 30

    const loop = (timestamp: number) => {
      simRAFRef.current = requestAnimationFrame(loop)
      if (userActiveRef.current || isRipplingRef.current) return
      if (timestamp - lastIdleTickRef.current < frameInterval) return
      lastIdleTickRef.current = timestamp

      const pos = simPosRef.current
      const tgt = simTargetRef.current
      pos.x += (tgt.x - pos.x) * speed
      pos.y += (tgt.y - pos.y) * speed
      tiltAt(pos.y, pos.x)

      if (Math.hypot(pos.x - tgt.x, pos.y - tgt.y) < 0.2) {
        simTargetRef.current = { x: Math.random() * gridCols, y: Math.random() * gridRows }
      }
    }

    simRAFRef.current = requestAnimationFrame(loop)
    return () => {
      if (simRAFRef.current != null) cancelAnimationFrame(simRAFRef.current)
    }
  }, [autoAnimate, gridCols, gridRows, tiltAt, mounted])

  // Global window listeners for full-viewport interaction
  useEffect(() => {
    if (!mounted) return
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('pointerleave', resetAll, { passive: true })
    window.addEventListener('click', onClick, { passive: true })

    return () => {
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerleave', resetAll)
      window.removeEventListener('click', onClick)

      if (rafRef.current != null) cancelAnimationFrame(rafRef.current)
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current)
    }
  }, [onPointerMove, resetAll, onClick, mounted])

  const rowCells = Array.from({ length: gridRows })
  const colCells = Array.from({ length: gridCols })

  const sceneStyle: React.CSSProperties = {
    gridTemplateColumns: `repeat(${gridCols}, 1fr)`,
    gridTemplateRows: `repeat(${gridRows}, 1fr)`,
    columnGap: colGap,
    rowGap: rowGap,
  }

  const wrapperStyle = {
    ['--cube-face-border']: resolvedBorderStyle,
    ['--cube-face-bg']: resolvedFaceColor,
  } as React.CSSProperties

  return (
    <div className="cubes-container" suppressHydrationWarning>
      <div className="default-animation" style={wrapperStyle}>
        <div ref={sceneRef} className="default-animation--scene" style={sceneStyle}>
          {rowCells.map((_, r) =>
            colCells.map((__, c) => (
              <div key={`${r}-${c}`} className="cube-cell">
                <div className="cube" data-row={r} data-col={c}>
                  <div className="cube-face cube-face--top" />
                  <div className="cube-face cube-face--bottom" />
                  <div className="cube-face cube-face--left" />
                  <div className="cube-face cube-face--right" />
                  <div className="cube-face cube-face--front" />
                  <div className="cube-face cube-face--back" />
                </div>
              </div>
            )),
          )}
        </div>
      </div>
    </div>
  )
}

export default Cubes
