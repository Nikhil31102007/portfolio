'use client'

import { useEffect, useRef, useState, useCallback } from 'react'
import { gsap } from 'gsap'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'
import useHighlightActiveSection from '@/hooks/useHighlightActiveSection'
import SunIcon from '@/components/atoms/SunIcon'
import MoonIcon from '@/components/atoms/MoonIcon'
import './PillNav.css'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollToPlugin)
}

interface PillNavItem {
  id: string
  label: string
  href: string
  ariaLabel?: string
}

interface PillNavProps {
  logo: string
  logoAlt?: string
  items: PillNavItem[]
  className?: string
  ease?: string
  initialLoadAnimation?: boolean
}

const sectionIds = ['top', 'skills', 'projects', 'education', 'highlights', 'contact']
const NAV_SCROLL_OFFSET = 88

const getSectionId = (href: string) => {
  const hashIndex = href.indexOf('#')
  if (hashIndex === -1) return null
  return href.slice(hashIndex + 1) || null
}

const PillNav = ({
  logo,
  logoAlt = 'Logo',
  items,
  className = '',
  ease = 'power3.easeOut',
  initialLoadAnimation = true,
}: PillNavProps) => {
  const [mounted, setMounted] = useState(false)
  const [theme, setTheme] = useState<'dark' | 'light'>('dark')
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const circleRefs = useRef<(HTMLSpanElement | null)[]>([])
  const tlRefs = useRef<(gsap.core.Timeline | null)[]>([])
  const activeTweenRefs = useRef<(gsap.core.Tween | null)[]>([])
  const logoImgRef = useRef<HTMLImageElement>(null)
  const logoTweenRef = useRef<gsap.core.Tween | null>(null)
  const hamburgerRef = useRef<HTMLButtonElement>(null)
  const mobileMenuRef = useRef<HTMLDivElement>(null)
  const navItemsRef = useRef<HTMLDivElement>(null)
  const logoRef = useRef<HTMLAnchorElement>(null)
  const scrollTweenRef = useRef<gsap.core.Tween | null>(null)
  const mobileMenuOpenRef = useRef(false)

  const activeSection = useHighlightActiveSection(sectionIds)

  const isDark = theme === 'dark'
  const baseColor = isDark ? '#141416' : '#211f1b'
  const pillColor = isDark ? '#242429' : '#ece6da'
  const pillTextColor = isDark ? '#e5e5e5' : '#211f1b'
  const hoveredPillTextColor = isDark ? '#00ff88' : '#f5f0e6'

  useEffect(() => {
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
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted) return
    const observer = new MutationObserver(() => {
      const current = document.documentElement.dataset.theme as 'dark' | 'light' | undefined
      if (current) {
        setTheme(current)
      }
    })
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
    return () => observer.disconnect()
  }, [mounted])

  const toggleTheme = useCallback((e?: React.MouseEvent) => {
    const current = (document.documentElement.dataset.theme as 'dark' | 'light') || 'dark'
    const next = current === 'dark' ? 'light' : 'dark'

    let originX = typeof window !== 'undefined' ? window.innerWidth / 2 : 0
    let originY = 40
    if (e && e.clientX !== undefined) {
      originX = e.clientX
      originY = e.clientY
    }

    if (typeof window !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent('theme-wave-toggle', {
          detail: { targetTheme: next, originX, originY },
        })
      )
    }

    setTheme(next)
    document.documentElement.dataset.theme = next
    try {
      localStorage.setItem('theme', next)
    } catch {
      // ignore
    }
  }, [])

  useEffect(() => {
    const layout = () => {
      circleRefs.current.forEach((circle) => {
        if (!circle?.parentElement) return

        const pill = circle.parentElement
        const rect = pill.getBoundingClientRect()
        const { width: w, height: h } = rect
        const R = ((w * w) / 4 + h * h) / (2 * h)
        const D = Math.ceil(2 * R) + 2
        const delta = Math.ceil(R - Math.sqrt(Math.max(0, R * R - (w * w) / 4))) + 1
        const originY = D - delta

        circle.style.width = `${D}px`
        circle.style.height = `${D}px`
        circle.style.bottom = `-${delta}px`

        gsap.set(circle, {
          xPercent: -50,
          scale: 0,
          transformOrigin: `50% ${originY}px`,
        })

        const label = pill.querySelector('.pill-label') as HTMLElement | null
        const white = pill.querySelector('.pill-label-hover') as HTMLElement | null

        if (label) gsap.set(label, { y: 0 })
        if (white) gsap.set(white, { y: h + 12, opacity: 0 })

        const index = circleRefs.current.indexOf(circle)
        if (index === -1) return

        tlRefs.current[index]?.kill()
        const tl = gsap.timeline({ paused: true })

        tl.to(circle, { scale: 1.2, xPercent: -50, duration: 2, ease, overwrite: 'auto' }, 0)

        if (label) {
          tl.to(label, { y: -(h + 8), duration: 2, ease, overwrite: 'auto' }, 0)
        }

        if (white) {
          gsap.set(white, { y: Math.ceil(h + 100), opacity: 0 })
          tl.to(white, { y: 0, opacity: 1, duration: 2, ease, overwrite: 'auto' }, 0)
        }

        tlRefs.current[index] = tl
      })
    }

    layout()
    const timer = setTimeout(layout, 50)

    const onResize = () => layout()
    window.addEventListener('resize', onResize)

    if (document.fonts?.ready) {
      document.fonts.ready
        .then(() => {
          layout()
        })
        .catch(() => {})
    }

    const menu = mobileMenuRef.current
    if (menu) {
      gsap.set(menu, { visibility: 'hidden', opacity: 0, scaleY: 1 })
    }

    if (initialLoadAnimation) {
      const logoEl = logoRef.current
      const navItems = navItemsRef.current

      if (logoEl) {
        gsap.set(logoEl, { scale: 0 })
        gsap.to(logoEl, {
          scale: 1,
          duration: 0.6,
          ease,
        })
      }

      if (navItems) {
        const targetWidth = navItems.scrollWidth
        gsap.set(navItems, { width: 0, overflow: 'hidden' })
        gsap.to(navItems, {
          width: targetWidth,
          duration: 0.6,
          ease,
          onComplete: () => {
            gsap.set(navItems, { overflow: 'visible', width: 'auto' })
            layout()
          },
        })
      }
    }

    return () => {
      clearTimeout(timer)
      window.removeEventListener('resize', onResize)
    }
  }, [items, ease, initialLoadAnimation])

  const handleEnter = (i: number) => {
    const tl = tlRefs.current[i]
    if (!tl) return
    activeTweenRefs.current[i]?.kill()
    activeTweenRefs.current[i] = tl.tweenTo(tl.duration(), {
      duration: 0.3,
      ease,
      overwrite: 'auto',
    })
  }

  const handleLeave = (i: number) => {
    const tl = tlRefs.current[i]
    if (!tl) return
    activeTweenRefs.current[i]?.kill()
    activeTweenRefs.current[i] = tl.tweenTo(0, {
      duration: 0.2,
      ease,
      overwrite: 'auto',
    })
  }

  const handleLogoEnter = () => {
    const img = logoImgRef.current
    if (!img) return
    logoTweenRef.current?.kill()
    gsap.set(img, { rotate: 0 })
    logoTweenRef.current = gsap.to(img, {
      rotate: 360,
      duration: 0.2,
      ease,
      overwrite: 'auto',
    })
  }

  const animateMobileMenu = (open: boolean) => {
    const hamburger = hamburgerRef.current
    const menu = mobileMenuRef.current

    if (hamburger) {
      const lines = hamburger.querySelectorAll('.hamburger-line')
      if (open) {
        gsap.to(lines[0], { rotation: 45, y: 3, duration: 0.3, ease })
        gsap.to(lines[1], { rotation: -45, y: -3, duration: 0.3, ease })
      } else {
        gsap.to(lines[0], { rotation: 0, y: 0, duration: 0.3, ease })
        gsap.to(lines[1], { rotation: 0, y: 0, duration: 0.3, ease })
      }
    }

    if (!menu) return

    if (open) {
      gsap.set(menu, { visibility: 'visible' })
      gsap.fromTo(
        menu,
        { opacity: 0, y: 10, scaleY: 1 },
        {
          opacity: 1,
          y: 0,
          scaleY: 1,
          duration: 0.3,
          ease,
          transformOrigin: 'top center',
        },
      )
      return
    }

    gsap.to(menu, {
      opacity: 0,
      y: 10,
      scaleY: 1,
      duration: 0.2,
      ease,
      transformOrigin: 'top center',
      onComplete: () => {
        gsap.set(menu, { visibility: 'hidden' })
      },
    })
  }

  const toggleMobileMenu = () => {
    const newState = !isMobileMenuOpen
    mobileMenuOpenRef.current = newState
    setIsMobileMenuOpen(newState)
    animateMobileMenu(newState)
  }

  const closeMobileMenu = () => {
    if (!mobileMenuOpenRef.current) return
    mobileMenuOpenRef.current = false
    setIsMobileMenuOpen(false)
    animateMobileMenu(false)
  }

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id)
    if (!el) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const offsetY = id === 'top' ? 0 : NAV_SCROLL_OFFSET

    window.history.pushState(null, '', `#${id}`)

    if (prefersReduced) {
      const top = el.getBoundingClientRect().top + window.scrollY - offsetY
      window.scrollTo({ top, behavior: 'auto' })
      return
    }

    scrollTweenRef.current?.kill()
    scrollTweenRef.current = gsap.to(window, {
      duration: 1.15,
      ease: 'power3.inOut',
      overwrite: 'auto',
      scrollTo: {
        y: el,
        offsetY,
        autoKill: true,
      },
    })
  }

  const handleNavClick = (event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    const id = getSectionId(href)
    if (!id) return

    event.preventDefault()
    closeMobileMenu()
    scrollToSection(id)
  }

  const cssVars = {
    ['--base']: baseColor,
    ['--pill-bg']: pillColor,
    ['--hover-text']: hoveredPillTextColor,
    ['--pill-text']: pillTextColor,
  } as React.CSSProperties

  if (!mounted) {
    return <div className="pill-nav-container" style={{ height: 42 }} />
  }

  return (
    <div className="pill-nav-container">
      <nav className={`pill-nav ${className}`} aria-label="Primary" style={cssVars}>
        <a
          className="pill-logo cursor-target"
          href="#top"
          aria-label="Home"
          onMouseEnter={handleLogoEnter}
          onClick={(event) => handleNavClick(event, '#top')}
          ref={logoRef}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logo} alt={logoAlt} ref={logoImgRef} />
        </a>

        <div className="pill-nav-items desktop-only" ref={navItemsRef}>
          <ul className="pill-list" role="menubar">
            {items.map((item, i) => (
              <li key={item.href || `item-${i}`} role="none">
                <a
                  role="menuitem"
                  href={item.href}
                  className={`pill cursor-target${activeSection === item.id ? ' is-active' : ''}`}
                  aria-label={item.ariaLabel || item.label}
                  onMouseEnter={() => handleEnter(i)}
                  onMouseLeave={() => handleLeave(i)}
                  onClick={(event) => handleNavClick(event, item.href)}
                >
                  <span
                    className="hover-circle"
                    aria-hidden="true"
                    ref={(el) => {
                      circleRefs.current[i] = el
                    }}
                  />
                  <span className="label-stack">
                    <span className="pill-label">{item.label}</span>
                    <span className="pill-label-hover" aria-hidden="true">
                      {item.label}
                    </span>
                  </span>
                </a>
              </li>
            ))}
            <li role="none">
              <button
                type="button"
                role="menuitem"
                className="pill cursor-target pill-theme-item"
                aria-label={`Switch to ${isDark ? 'light' : 'dark'} theme`}
                onClick={toggleTheme}
                onMouseEnter={() => handleEnter(items.length)}
                onMouseLeave={() => handleLeave(items.length)}
              >
                <span
                  className="hover-circle"
                  aria-hidden="true"
                  ref={(el) => {
                    circleRefs.current[items.length] = el
                  }}
                />
                <span className="label-stack">
                  <span className="pill-label flex items-center gap-1.5">
                    {isDark ? <SunIcon className="w-3.5 h-3.5" /> : <MoonIcon className="w-3.5 h-3.5" />}
                    <span>{isDark ? 'LIGHT' : 'DARK'}</span>
                  </span>
                  <span className="pill-label-hover flex items-center gap-1.5" aria-hidden="true">
                    {isDark ? <SunIcon className="w-3.5 h-3.5" /> : <MoonIcon className="w-3.5 h-3.5" />}
                    <span>{isDark ? 'LIGHT' : 'DARK'}</span>
                  </span>
                </span>
              </button>
            </li>
          </ul>
        </div>

        <button
          className="mobile-menu-button mobile-only"
          onClick={toggleMobileMenu}
          aria-label="Toggle menu"
          aria-expanded={isMobileMenuOpen}
          ref={hamburgerRef}
        >
          <span className="hamburger-line" />
          <span className="hamburger-line" />
        </button>
      </nav>

      <div className="mobile-menu-popover mobile-only" ref={mobileMenuRef} style={cssVars}>
        <ul className="mobile-menu-list">
          {items.map((item, i) => (
            <li key={item.href || `mobile-item-${i}`}>
              <a
                href={item.href}
                className={`mobile-menu-link cursor-target${activeSection === item.id ? ' is-active' : ''}`}
                onClick={(event) => handleNavClick(event, item.href)}
              >
                {item.label}
              </a>
            </li>
          ))}
          <li>
            <button className="mobile-menu-link mobile-theme-btn cursor-target" onClick={toggleTheme}>
              {isDark ? <SunIcon /> : <MoonIcon />}
              <span>{isDark ? 'Light Mode' : 'Dark Mode'}</span>
            </button>
          </li>
        </ul>
      </div>
    </div>
  )
}

export default PillNav
