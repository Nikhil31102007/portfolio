'use client'

import React, { useEffect, useRef, useState, useCallback } from 'react'
import * as THREE from 'three'

interface TechLogoConfig {
  id: string
  name: string
  version: string
  category: string
  src: string
  color: string
  scale: number
}

const TECH_LOGOS: TechLogoConfig[] = [
  {
    id: 'react',
    name: 'React.js',
    version: 'v19.0',
    category: 'UI Library',
    src: '/dist/React.webp',
    color: '#61DAFB',
    scale: 64,
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    version: 'v5.7',
    category: 'Type System',
    src: '/dist/TypeScript.webp',
    color: '#3178C6',
    scale: 64,
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    version: 'v4.0',
    category: 'Styling Engine',
    src: '/dist/Tailwind CSS.webp',
    color: '#38BDF8',
    scale: 64,
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    version: 'v22.0',
    category: 'Runtime',
    src: '/dist/Node.js.webp',
    color: '#539E43',
    scale: 64,
  },
  {
    id: 'express',
    name: 'Express.js',
    version: 'v4.21',
    category: 'Backend Framework',
    src: '/dist/Express.webp',
    color: '#E0E0E0',
    scale: 64,
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    version: 'ESNext',
    category: 'Language',
    src: '/dist/JavaScript.webp',
    color: '#F7DF1E',
    scale: 64,
  },
  {
    id: 'mongodb',
    name: 'MongoDB',
    version: 'v8.0',
    category: 'NoSQL Database',
    src: '/dist/MongoDB.webp',
    color: '#13AA52',
    scale: 64,
  },
  {
    id: 'postgresql',
    name: 'PostgreSQL',
    version: 'v16.0',
    category: 'Relational DB',
    src: '/dist/PostgresSQL.webp',
    color: '#336791',
    scale: 64,
  },
]

const PARTICLES_PER_LOGO = 2400
const TOTAL_PARTICLES = TECH_LOGOS.length * PARTICLES_PER_LOGO

// Frame-rate independent exponential smoothing helper
function expSmooth(current: number, target: number, decayRate: number, dt: number): number {
  return current + (target - current) * (1 - Math.exp(-decayRate * dt))
}

// Normalized coordinate layout generator with Poisson-style rejection sampling + deterministic fallback
interface NormalizedPosition {
  x: number // -1 to 1 normalized against safeBoundX
  y: number // -1 to 1 normalized against safeBoundY
}

function generateRandomizedClusterLayout(
  count: number,
  logoScale: number,
  visWidth: number,
  visHeight: number
): { centers: THREE.Vector3[]; normalized: NormalizedPosition[]; safeBoundX: number; safeBoundY: number } {
  // Frustum safety margin: 12 (camera drift) + 12 (mouse repulsion) + 4 (wander) + 4 (padding) = 32
  const margin = 32
  const maxExtent = logoScale + margin

  // Compute safe world space bounds so cluster radius + margin + wander + cam drift never clips frustum
  const safeBoundX = Math.max(logoScale, visWidth * 0.44 - maxExtent)
  const safeBoundY = Math.max(logoScale, visHeight * 0.44 - maxExtent)

  // Minimum center-to-center distance (diameter ≈ 2 * scale, require >= 1.35x diameter or responsive safe fit)
  const idealMinDist = logoScale * 2.2
  const minRequiredDist = Math.min(idealMinDist, Math.min(safeBoundX, safeBoundY) * 1.1)

  const centers: THREE.Vector3[] = []
  const normalized: NormalizedPosition[] = []
  const maxAttempts = 300

  for (let i = 0; i < count; i++) {
    let placed = false
    for (let attempt = 0; attempt < maxAttempts; attempt++) {
      const rx = (Math.random() * 2 - 1) * safeBoundX
      const ry = (Math.random() * 2 - 1) * safeBoundY

      let valid = true
      for (let j = 0; j < centers.length; j++) {
        const d = Math.hypot(rx - centers[j].x, ry - centers[j].y)
        if (d < minRequiredDist) {
          valid = false
          break
        }
      }

      if (valid) {
        centers.push(new THREE.Vector3(rx, ry, 0))
        normalized.push({ x: rx / safeBoundX, y: ry / safeBoundY })
        placed = true
        break
      }
    }

    // Deterministic non-overlapping fallback if random placement does not converge
    if (!placed) {
      const angle = (i / count) * Math.PI * 2 + (i % 2 === 0 ? 0.35 : -0.35)
      const radialFactor = i % 2 === 0 ? 0.78 : 0.48
      const fallbackX = Math.cos(angle) * safeBoundX * radialFactor
      const fallbackY = Math.sin(angle) * safeBoundY * radialFactor
      centers.push(new THREE.Vector3(fallbackX, fallbackY, 0))
      normalized.push({ x: fallbackX / safeBoundX, y: fallbackY / safeBoundY })
    }
  }

  return { centers, normalized, safeBoundX, safeBoundY }
}

// Sample pixel points and RGB from image via offscreen canvas
function sampleLogoImage(
  src: string,
  targetCount: number,
  targetScale: number
): Promise<{ positions: Float32Array; colors: Float32Array }> {
  return new Promise((resolve) => {
    const img = new Image()

    const handleLoad = () => {
      const sampleSize = 160
      const canvas = document.createElement('canvas')
      canvas.width = sampleSize
      canvas.height = sampleSize
      const ctx = canvas.getContext('2d', { willReadFrequently: true })

      if (!ctx) {
        resolve(createFallbackPoints(targetCount, targetScale))
        return
      }

      ctx.clearRect(0, 0, sampleSize, sampleSize)
      const aspect = (img.naturalWidth || 1) / (img.naturalHeight || 1)
      const innerSize = sampleSize * 0.78
      const pad = (sampleSize - innerSize) / 2
      let drawW = innerSize
      let drawH = innerSize
      let drawX = pad
      let drawY = pad
      if (aspect > 1) {
        drawH = innerSize / aspect
        drawY = pad + (innerSize - drawH) / 2
      } else {
        drawW = innerSize * aspect
        drawX = pad + (innerSize - drawW) / 2
      }

      try {
        ctx.drawImage(img, drawX, drawY, drawW, drawH)
        const imgData = ctx.getImageData(0, 0, sampleSize, sampleSize).data

        const validPixels: { x: number; y: number; r: number; g: number; b: number }[] = []
        for (let y = 0; y < sampleSize; y++) {
          for (let x = 0; x < sampleSize; x++) {
            const idx = (y * sampleSize + x) * 4
            const a = imgData[idx + 3]
            if (a > 20) {
              const r = imgData[idx] / 255
              const g = imgData[idx + 1] / 255
              const b = imgData[idx + 2] / 255
              validPixels.push({
                x: (x / sampleSize - 0.5) * targetScale * 2,
                y: -(y / sampleSize - 0.5) * targetScale * 2,
                r,
                g,
                b,
              })
            }
          }
        }

        if (validPixels.length === 0) {
          resolve(createFallbackPoints(targetCount, targetScale))
          return
        }

        const positions = new Float32Array(targetCount * 3)
        const colors = new Float32Array(targetCount * 3)

        for (let i = 0; i < targetCount; i++) {
          const pIdx = Math.floor((i / targetCount) * validPixels.length)
          const p = validPixels[pIdx % validPixels.length]
          const jitter = 0.35
          positions[i * 3 + 0] = p.x + (Math.random() - 0.5) * jitter
          positions[i * 3 + 1] = p.y + (Math.random() - 0.5) * jitter
          positions[i * 3 + 2] = (Math.random() - 0.5) * 3

          colors[i * 3 + 0] = Math.min(1.0, p.r * 1.15)
          colors[i * 3 + 1] = Math.min(1.0, p.g * 1.15)
          colors[i * 3 + 2] = Math.min(1.0, p.b * 1.15)
        }

        resolve({ positions, colors })
      } catch {
        resolve(createFallbackPoints(targetCount, targetScale))
      }
    }

    function createFallbackPoints(count: number, scale: number) {
      const positions = new Float32Array(count * 3)
      const colors = new Float32Array(count * 3)
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2
        const r = Math.sqrt(Math.random()) * scale * 0.9
        positions[i * 3 + 0] = Math.cos(angle) * r
        positions[i * 3 + 1] = Math.sin(angle) * r
        positions[i * 3 + 2] = (Math.random() - 0.5) * 3
        colors[i * 3 + 0] = 0.0
        colors[i * 3 + 1] = 1.0
        colors[i * 3 + 2] = 0.53
      }
      return { positions, colors }
    }

    img.onload = handleLoad
    img.onerror = () => resolve(createFallbackPoints(targetCount, targetScale))
    img.src = src
    if (img.complete) {
      handleLoad()
    }
  })
}

// GLSL Vertex Shader: Ambient particles are 100% invisible (alpha = 0, early discard) until hovered
const vertexShader = `
  uniform float uTime;
  uniform float uFormationWeights[8];
  uniform float uParticleAlphas[8];
  uniform float uSpinAngles[8];
  uniform vec3 uClusterCenters[8];
  uniform vec2 uMouse;
  uniform float uMouseActive;
  uniform float uHoverInfluence;
  uniform int uHoveredCluster;
  uniform float uPixelRatio;

  attribute vec3 aAmbientPos;
  attribute vec3 aLogoLocalPos;
  attribute vec3 aTargetColor;
  attribute vec3 aAmbientColor;
  attribute float aClusterIdx;
  attribute float aSize;
  attribute float aTargetSize;
  attribute vec4 aRandom;

  varying vec3 vColor;
  varying float vAlpha;
  varying float vHighlight;

  void main() {
    int cIdx = int(aClusterIdx);
    float weight = 0.0;
    float alphaFactor = 0.0;
    float spin = 0.0;
    vec3 center = vec3(0.0);

    if (cIdx >= 0 && cIdx < 8) {
      weight = uFormationWeights[cIdx];
      alphaFactor = uParticleAlphas[cIdx];
      spin = uSpinAngles[cIdx];
      center = uClusterCenters[cIdx];
    }

    // Effective visibility is strictly zero when ambient or fading out
    float effectiveAlpha = alphaFactor * smoothstep(0.0, 0.25, weight);

    // If completely invisible, skip rasterization overhead by setting point size to 0
    if (effectiveAlpha <= 0.002) {
      gl_PointSize = 0.0;
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      vAlpha = 0.0;
      vColor = vec3(0.0);
      vHighlight = 0.0;
      return;
    }

    float t = uTime * 0.45;
    // Organic drift / wander for breathing only when visible
    vec3 wander = vec3(
      sin(t * 1.4 + aRandom.x * 6.28),
      cos(t * 1.2 + aRandom.y * 6.28),
      sin(t * 1.0 + aRandom.z * 6.28)
    ) * (3.5 * (1.0 - smoothstep(0.7, 1.0, weight)));

    vec3 local = aLogoLocalPos;
    float cosA = cos(spin);
    float sinA = sin(spin);
    vec3 rotatedLocal = vec3(
      local.x * cosA + local.z * sinA,
      local.y + sin(spin) * local.x * 0.08,
      -local.x * sinA + local.z * cosA
    );

    vec3 targetPos = center + rotatedLocal;
    float smoothW = smoothstep(0.0, 1.0, weight);
    float assembleDistort = sin(smoothW * 3.14159265);
    vec3 vortex = vec3(-rotatedLocal.y, rotatedLocal.x, rotatedLocal.z) * 0.22 * assembleDistort;

    // Smoothly assemble into logo
    vec3 finalPos = targetPos + vortex + wander;

    // Cursor repulsion (active only when cluster is forming/visible)
    if (uMouseActive > 0.5) {
      vec2 mouseDistVec = finalPos.xy - uMouse;
      float mouseDist = length(mouseDistVec);
      if (mouseDist < 85.0 && mouseDist > 0.5) {
        float repulse = (1.0 - mouseDist / 85.0) * 12.0;
        finalPos.xy += normalize(mouseDistVec) * repulse;
        finalPos.z += repulse * 0.5;
      }
    }

    // Color & Alpha
    vec3 col = mix(aAmbientColor, aTargetColor, smoothstep(0.1, 0.85, weight));
    
    // Shimmer / twinkle only while forming / visible
    float twinkle = 0.88 + 0.12 * sin(uTime * 3.0 + aRandom.w * 6.28);
    float finalAlpha = effectiveAlpha * twinkle;

    vColor = col;
    vAlpha = clamp(finalAlpha, 0.0, 1.0);
    vHighlight = weight * 0.4;

    float baseSize = mix(aSize, aTargetSize, weight);
    vec4 mvPosition = modelViewMatrix * vec4(finalPos, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    gl_PointSize = baseSize * uPixelRatio * (420.0 / -mvPosition.z);
  }
`

// GLSL Fragment Shader
const fragmentShader = `
  precision highp float;

  varying vec3 vColor;
  varying float vAlpha;
  varying float vHighlight;

  void main() {
    if (vAlpha <= 0.005) {
      discard;
    }

    vec2 coord = gl_PointCoord - vec2(0.5);
    float dist = length(coord);

    if (dist > 0.5) {
      discard;
    }

    float softEdge = 1.0 - smoothstep(0.32, 0.5, dist);
    float coreGlow = exp(-dist * 4.2);

    vec3 finalColor = vColor + vec3(vHighlight * 0.35);
    float finalAlpha = vAlpha * softEdge * (0.75 + coreGlow * 0.45);

    gl_FragColor = vec4(finalColor, finalAlpha);
  }
`

// Explicit FSM states per cluster
enum ClusterFSMState {
  HIDDEN = 0, // Ambient: 100% invisible (alpha = 0)
  FORMING = 1, // Hovered: fading in from 0 + assembling shape simultaneously
  PARTICLES_FADING_OUT = 2, // Clicked: particles fade out to 0 over 180ms
  LOGO_SPINNING = 3, // Particles invisible: Real logo mesh fades in, spins 360°, fades out
  PARTICLES_RETURNING = 4, // Real logo gone: particles smoothly fade back in
}

interface ClusterRuntimeState {
  fsmState: ClusterFSMState
  formationWeight: number
  particleAlpha: number
  logoOpacity: number
  spinAngle: number
  spinProgress: number
  timer: number
}

export const HeroConstellation: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null)
  const [activeLogo, setActiveLogo] = useState<TechLogoConfig | null>(null)
  const [isClickSpinning, setIsClickSpinning] = useState<boolean>(false)
  const [isLoaded, setIsLoaded] = useState<boolean>(false)

  const activeClusterRef = useRef<number>(-1)
  const hoveredClusterRef = useRef<number>(-1)

  // These refs avoid triggering React re-renders on every animation frame.
  const isClickSpinningRef = useRef<boolean>(false)
  const lastActiveLogoIdxRef = useRef<number | null>(null)

  // Pre-allocated per-cluster state machine
  const clusterStatesRef = useRef<ClusterRuntimeState[]>(
    Array.from({ length: TECH_LOGOS.length }, () => ({
      fsmState: ClusterFSMState.HIDDEN,
      formationWeight: 0.0,
      particleAlpha: 0.0,
      logoOpacity: 0.0,
      spinAngle: 0.0,
      spinProgress: 0.0,
      timer: 0.0,
    }))
  )

  const hoverInfluenceRef = useRef<number>(0)
  const mousePosRef = useRef<THREE.Vector2>(new THREE.Vector2(-9999, -9999))
  const mouseWorldPosRef = useRef<THREE.Vector2>(new THREE.Vector2(-9999, -9999))
  const mouseActiveRef = useRef<number>(0)
  const lastTimeRef = useRef<number>(0)

  // Handle click on canvas: trigger real image materialization and 3D spin
  const handleCanvasClick = useCallback(() => {
    const activeIdx = activeClusterRef.current
    if (activeIdx >= 0 && activeIdx < TECH_LOGOS.length) {
      const states = clusterStatesRef.current
      const current = states[activeIdx]

      // Ignore rapid repeated clicks on the exact same logo mid-spin
      if (
        current.fsmState === ClusterFSMState.PARTICLES_FADING_OUT ||
        current.fsmState === ClusterFSMState.LOGO_SPINNING ||
        current.fsmState === ClusterFSMState.PARTICLES_RETURNING
      ) {
        return
      }

      // If another logo was mid-spin, abort it cleanly so meshes never overlap
      for (let i = 0; i < states.length; i++) {
        if (i !== activeIdx && states[i].fsmState !== ClusterFSMState.HIDDEN) {
          states[i].fsmState = ClusterFSMState.HIDDEN
          states[i].logoOpacity = 0.0
          states[i].particleAlpha = 0.0
          states[i].formationWeight = 0.0
          states[i].spinAngle = 0.0
          states[i].spinProgress = 0.0
        }
      }

      // Initiate sequence: Particles fade out completely first
      current.fsmState = ClusterFSMState.PARTICLES_FADING_OUT
      current.timer = 0.0
      current.spinProgress = 0.0
      current.spinAngle = 0.0
      isClickSpinningRef.current = true
      setIsClickSpinning(true)
    }
  }, [])

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    let animationFrameId: number
    let points: THREE.Points
    let shaderMaterial: THREE.ShaderMaterial
    let isDisposed = false
    let isPaused = false

    const width = container.clientWidth || 480
    const height = container.clientHeight || 540

    // Setup Three.js Scene
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(45, width / height, 1, 1000)
    camera.position.z = 480

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    })
    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setClearColor(0x000000, 0)
    container.appendChild(renderer.domElement)

    const vFOV = (camera.fov * Math.PI) / 180
    const visibleHeight = 2 * Math.tan(vFOV / 2) * camera.position.z
    const visibleWidth = visibleHeight * camera.aspect

    // Compute randomized non-overlapping layout
    const layout = generateRandomizedClusterLayout(TECH_LOGOS.length, TECH_LOGOS[0].scale, visibleWidth, visibleHeight)
    const clusterCenters = layout.centers
    const normalizedLayout = layout.normalized

    // Setup 3D Real Image Meshes for crisp logo materialization on click
    const textureLoader = new THREE.TextureLoader()
    const realLogoMeshes: THREE.Mesh[] = TECH_LOGOS.map((logo, idx) => {
      const texture = textureLoader.load(logo.src)
      texture.generateMipmaps = true
      texture.minFilter = THREE.LinearMipmapLinearFilter
      if ('colorSpace' in texture && THREE.SRGBColorSpace) {
        texture.colorSpace = THREE.SRGBColorSpace
      }

      const mat = new THREE.MeshBasicMaterial({
        map: texture,
        transparent: true,
        opacity: 0,
        depthWrite: false,
        side: THREE.DoubleSide,
      })

      // Image plane size matching scale (scale * 2.0 = 128 units)
      const planeSize = logo.scale * 2.0
      const geom = new THREE.PlaneGeometry(planeSize, planeSize)
      const mesh = new THREE.Mesh(geom, mat)
      mesh.position.copy(clusterCenters[idx])
      mesh.visible = false
      scene.add(mesh)
      return mesh
    })

    // Pre-allocated uniform arrays
    const uniformFormationWeights = new Float32Array(TECH_LOGOS.length)
    const uniformParticleAlphas = new Float32Array(TECH_LOGOS.length)
    const uniformSpinAngles = new Float32Array(TECH_LOGOS.length)

    // Load and sample all 8 logos for particles
    async function initParticles() {
      const geometry = new THREE.BufferGeometry()

      const aAmbientPos = new Float32Array(TOTAL_PARTICLES * 3)
      const aLogoLocalPos = new Float32Array(TOTAL_PARTICLES * 3)
      const aTargetColor = new Float32Array(TOTAL_PARTICLES * 3)
      const aAmbientColor = new Float32Array(TOTAL_PARTICLES * 3)
      const aClusterIdx = new Float32Array(TOTAL_PARTICLES)
      const aSize = new Float32Array(TOTAL_PARTICLES)
      const aTargetSize = new Float32Array(TOTAL_PARTICLES)
      const aRandom = new Float32Array(TOTAL_PARTICLES * 4)

      const sampledLogos = await Promise.all(
        TECH_LOGOS.map((logo) => sampleLogoImage(logo.src, PARTICLES_PER_LOGO, logo.scale))
      )

      if (isDisposed) return

      let pOffset = 0

      TECH_LOGOS.forEach((logo, logoIdx) => {
        const sampled = sampledLogos[logoIdx]
        const logoBaseColor = new THREE.Color(logo.color)

        for (let i = 0; i < PARTICLES_PER_LOGO; i++) {
          const globalIdx = pOffset + i
          const center = clusterCenters[logoIdx]

          const ambX = center.x + (Math.random() - 0.5) * 8
          const ambY = center.y + (Math.random() - 0.5) * 8
          const ambZ = center.z + (Math.random() - 0.5) * 3

          aAmbientPos[globalIdx * 3 + 0] = ambX
          aAmbientPos[globalIdx * 3 + 1] = ambY
          aAmbientPos[globalIdx * 3 + 2] = ambZ

          aLogoLocalPos[globalIdx * 3 + 0] = sampled.positions[i * 3 + 0]
          aLogoLocalPos[globalIdx * 3 + 1] = sampled.positions[i * 3 + 1]
          aLogoLocalPos[globalIdx * 3 + 2] = sampled.positions[i * 3 + 2]

          aTargetColor[globalIdx * 3 + 0] = sampled.colors[i * 3 + 0]
          aTargetColor[globalIdx * 3 + 1] = sampled.colors[i * 3 + 1]
          aTargetColor[globalIdx * 3 + 2] = sampled.colors[i * 3 + 2]

          aAmbientColor[globalIdx * 3 + 0] = logoBaseColor.r
          aAmbientColor[globalIdx * 3 + 1] = logoBaseColor.g
          aAmbientColor[globalIdx * 3 + 2] = logoBaseColor.b

          aClusterIdx[globalIdx] = logoIdx
          aSize[globalIdx] = 2.4 + Math.random() * 1.4
          aTargetSize[globalIdx] = 3.6 + Math.random() * 1.6

          aRandom[globalIdx * 4 + 0] = Math.random()
          aRandom[globalIdx * 4 + 1] = Math.random()
          aRandom[globalIdx * 4 + 2] = Math.random()
          aRandom[globalIdx * 4 + 3] = Math.random()
        }

        pOffset += PARTICLES_PER_LOGO
      })

      geometry.setAttribute('position', new THREE.BufferAttribute(aAmbientPos, 3))
      geometry.setAttribute('aAmbientPos', new THREE.BufferAttribute(aAmbientPos, 3))
      geometry.setAttribute('aLogoLocalPos', new THREE.BufferAttribute(aLogoLocalPos, 3))
      geometry.setAttribute('aTargetColor', new THREE.BufferAttribute(aTargetColor, 3))
      geometry.setAttribute('aAmbientColor', new THREE.BufferAttribute(aAmbientColor, 3))
      geometry.setAttribute('aClusterIdx', new THREE.BufferAttribute(aClusterIdx, 1))
      geometry.setAttribute('aSize', new THREE.BufferAttribute(aSize, 1))
      geometry.setAttribute('aTargetSize', new THREE.BufferAttribute(aTargetSize, 1))
      geometry.setAttribute('aRandom', new THREE.BufferAttribute(aRandom, 4))

      const uniforms = {
        uTime: { value: 0 },
        uFormationWeights: { value: uniformFormationWeights },
        uParticleAlphas: { value: uniformParticleAlphas },
        uSpinAngles: { value: uniformSpinAngles },
        uClusterCenters: { value: clusterCenters },
        uMouse: { value: new THREE.Vector2(-9999, -9999) },
        uMouseActive: { value: 0.0 },
        uHoverInfluence: { value: 0.0 },
        uHoveredCluster: { value: -1 },
        uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
      }

      shaderMaterial = new THREE.ShaderMaterial({
        vertexShader,
        fragmentShader,
        uniforms,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      })

      points = new THREE.Points(geometry, shaderMaterial)
      scene.add(points)

      setIsLoaded(true)
    }

    initParticles()

    // Mouse / Touch Interaction
    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect()
      const clientX = e.clientX - rect.left
      const clientY = e.clientY - rect.top

      const ndcX = (clientX / rect.width) * 2 - 1
      const ndcY = -(clientY / rect.height) * 2 + 1

      mousePosRef.current.set(ndcX, ndcY)
      mouseActiveRef.current = 1.0

      const curVFOV = (camera.fov * Math.PI) / 180
      const curVisH = 2 * Math.tan(curVFOV / 2) * camera.position.z
      const curVisW = curVisH * camera.aspect

      const worldX = ndcX * (curVisW / 2)
      const worldY = ndcY * (curVisH / 2)
      mouseWorldPosRef.current.set(worldX, worldY)

      // Find nearest cluster within activation radius matching larger scale (75 units)
      let nearestIdx = -1
      let minDist = Infinity
      const hoverRadius = 75

      clusterCenters.forEach((center, idx) => {
        const dist = Math.hypot(worldX - center.x, worldY - center.y)
        if (dist < hoverRadius && dist < minDist) {
          minDist = dist
          nearestIdx = idx
        }
      })

      hoveredClusterRef.current = nearestIdx
      activeClusterRef.current = nearestIdx

      if (nearestIdx >= 0) {
        if (lastActiveLogoIdxRef.current !== nearestIdx) {
          lastActiveLogoIdxRef.current = nearestIdx
          setActiveLogo(TECH_LOGOS[nearestIdx])
        }
      } else {
        const anySpinning = clusterStatesRef.current.some(
          (s) =>
            s.fsmState === ClusterFSMState.LOGO_SPINNING ||
            s.fsmState === ClusterFSMState.PARTICLES_FADING_OUT ||
            s.fsmState === ClusterFSMState.PARTICLES_RETURNING
        )
        if (!anySpinning) {
          if (lastActiveLogoIdxRef.current !== null) {
            lastActiveLogoIdxRef.current = null
            setActiveLogo(null)
          }
        }
      }
    }

    const handlePointerLeave = () => {
      mouseActiveRef.current = 0.0
      mouseWorldPosRef.current.set(-9999, -9999)
      hoveredClusterRef.current = -1
      activeClusterRef.current = -1

      const anySpinning = clusterStatesRef.current.some(
        (s) =>
          s.fsmState === ClusterFSMState.LOGO_SPINNING ||
          s.fsmState === ClusterFSMState.PARTICLES_FADING_OUT ||
          s.fsmState === ClusterFSMState.PARTICLES_RETURNING
      )
      if (!anySpinning) {
        if (lastActiveLogoIdxRef.current !== null) {
          lastActiveLogoIdxRef.current = null
          setActiveLogo(null)
        }
      }
    }

    container.addEventListener('pointermove', handlePointerMove, { passive: true })
    container.addEventListener('pointerleave', handlePointerLeave, { passive: true })

    const handleResize = () => {
      if (!container || isDisposed) return
      const w = container.clientWidth || 480
      const h = container.clientHeight || 540
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)

      const curVisH = 2 * Math.tan(vFOV / 2) * camera.position.z
      const curVisW = curVisH * camera.aspect

      const margin = 32
      const maxExtent = TECH_LOGOS[0].scale + margin
      const curSafeBoundX = Math.max(TECH_LOGOS[0].scale, curVisW * 0.44 - maxExtent)
      const curSafeBoundY = Math.max(TECH_LOGOS[0].scale, curVisH * 0.44 - maxExtent)

      normalizedLayout.forEach((norm, i) => {
        clusterCenters[i].x = norm.x * curSafeBoundX
        clusterCenters[i].y = norm.y * curSafeBoundY
        if (realLogoMeshes[i]) {
          realLogoMeshes[i].position.copy(clusterCenters[i])
        }
      })

      if (shaderMaterial) {
        shaderMaterial.uniforms.uPixelRatio.value = Math.min(window.devicePixelRatio || 1, 2)
      }
    }

    const resizeObserver = new ResizeObserver(handleResize)
    resizeObserver.observe(container)

    lastTimeRef.current = performance.now()
    const startTime = performance.now()

    const animate = (timeNow: number) => {
      if (isDisposed || isPaused) return
      animationFrameId = requestAnimationFrame(animate)

      // Delta time normalization (clamped to 50ms to prevent background tab spikes)
      const dt = Math.min((timeNow - lastTimeRef.current) * 0.001, 0.05)
      lastTimeRef.current = timeNow

      const elapsed = (timeNow - startTime) * 0.001

      // Smooth hover influence transition
      const targetHoverInfluence = mouseActiveRef.current > 0.5 ? 1.0 : 0.0
      hoverInfluenceRef.current = expSmooth(hoverInfluenceRef.current, targetHoverInfluence, 6.0, dt)

      const states = clusterStatesRef.current
      const hoveredIdx = hoveredClusterRef.current
      let stillSpinningAny = false

      // Update per-cluster FSM state machine
      for (let i = 0; i < TECH_LOGOS.length; i++) {
        const st = states[i]
        const realMesh = realLogoMeshes[i]
        const meshMat = realMesh?.material as THREE.MeshBasicMaterial
        const isHovered = hoveredIdx === i

        switch (st.fsmState) {
          case ClusterFSMState.HIDDEN: {
            // Ambient / idle: 100% invisible, unformed
            st.formationWeight = expSmooth(st.formationWeight, 0.0, 7.5, dt)
            st.particleAlpha = expSmooth(st.particleAlpha, 0.0, 7.5, dt)
            if (st.particleAlpha < 0.002) st.particleAlpha = 0.0
            if (st.formationWeight < 0.002) st.formationWeight = 0.0
            st.logoOpacity = 0.0
            st.spinAngle = 0.0

            if (isHovered) {
              st.fsmState = ClusterFSMState.FORMING
            }
            break
          }

          case ClusterFSMState.FORMING: {
            // Hovered: particles smoothly fade in and assemble into logo shape simultaneously
            st.formationWeight = expSmooth(st.formationWeight, 1.0, 7.5, dt)
            st.particleAlpha = expSmooth(st.particleAlpha, 1.0, 7.5, dt)
            st.logoOpacity = 0.0
            st.spinAngle = 0.0

            if (!isHovered) {
              st.fsmState = ClusterFSMState.HIDDEN
            }
            break
          }

          case ClusterFSMState.PARTICLES_FADING_OUT: {
            // On click: particles fade out completely first (180ms)
            stillSpinningAny = true
            st.timer += dt
            const fadeOutDuration = 0.18
            st.particleAlpha = Math.max(0.0, 1.0 - st.timer / fadeOutDuration)
            st.formationWeight = 1.0 // Keep shape integrity while fading out

            if (st.particleAlpha <= 0.01) {
              st.particleAlpha = 0.0
              st.fsmState = ClusterFSMState.LOGO_SPINNING
              st.timer = 0.0
              st.spinProgress = 0.0
            }
            break
          }

          case ClusterFSMState.LOGO_SPINNING: {
            // Particles are 100% invisible; real logo image fades in, spins 360°, and fades out
            stillSpinningAny = true
            st.particleAlpha = 0.0
            const spinDuration = 1.25
            st.spinProgress += dt / spinDuration

            if (st.spinProgress >= 1.0) {
              st.spinProgress = 1.0
              st.spinAngle = Math.PI * 2
              st.logoOpacity = 0.0
              st.fsmState = ClusterFSMState.PARTICLES_RETURNING
              st.timer = 0.0
            } else {
              const p = st.spinProgress
              // Smooth cubic ease for 360° rotation
              const ease = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2
              st.spinAngle = ease * Math.PI * 2

              // Real image cross-fade: fast fade in, hold, fast fade out
              if (p < 0.14) {
                st.logoOpacity = p / 0.14
              } else if (p > 0.86) {
                st.logoOpacity = (1.0 - p) / 0.14
              } else {
                st.logoOpacity = 1.0
              }
            }
            break
          }

          case ClusterFSMState.PARTICLES_RETURNING: {
            // Real logo is gone; particles smoothly fade back in (220ms)
            stillSpinningAny = true
            st.logoOpacity = 0.0
            st.timer += dt
            const returnDuration = 0.22
            st.particleAlpha = Math.min(1.0, st.timer / returnDuration)
            st.formationWeight = 1.0

            if (st.particleAlpha >= 0.99) {
              st.particleAlpha = 1.0
              st.spinAngle = 0.0
              st.spinProgress = 0.0
              st.fsmState = isHovered ? ClusterFSMState.FORMING : ClusterFSMState.HIDDEN
            }
            break
          }
        }

        // Apply state to real mesh with visibility gating for optimal fill rate
        if (realMesh && meshMat) {
          if (st.logoOpacity > 0.001) {
            realMesh.visible = true
            meshMat.opacity = st.logoOpacity
            realMesh.rotation.y = st.spinAngle
            realMesh.rotation.x = Math.sin(st.spinAngle) * 0.08
          } else {
            realMesh.visible = false
            meshMat.opacity = 0.0
            realMesh.rotation.set(0, 0, 0)
          }
        }

        // Update pre-allocated uniform arrays
        uniformFormationWeights[i] = st.formationWeight
        uniformParticleAlphas[i] = st.particleAlpha
        uniformSpinAngles[i] = st.spinAngle
      }

      if (isClickSpinningRef.current !== stillSpinningAny) {
        isClickSpinningRef.current = stillSpinningAny
        setIsClickSpinning(stillSpinningAny)
      }

      // Update shader uniforms
      if (shaderMaterial) {
        shaderMaterial.uniforms.uTime.value = elapsed
        shaderMaterial.uniforms.uMouse.value.copy(mouseWorldPosRef.current)
        shaderMaterial.uniforms.uMouseActive.value = mouseActiveRef.current
        shaderMaterial.uniforms.uHoverInfluence.value = hoverInfluenceRef.current
        shaderMaterial.uniforms.uHoveredCluster.value = hoveredClusterRef.current
      }

      // Delta-time smoothed camera drift
      const targetCamX = mouseActiveRef.current > 0.1 ? mousePosRef.current.x * 12 : 0
      const targetCamY = mouseActiveRef.current > 0.1 ? mousePosRef.current.y * 12 : 0
      camera.position.x = expSmooth(camera.position.x, targetCamX, 4.0, dt)
      camera.position.y = expSmooth(camera.position.y, targetCamY, 4.0, dt)
      camera.lookAt(0, 0, 0)

      renderer.render(scene, camera)
    }

    animationFrameId = requestAnimationFrame(animate)

    const onVisibilityChange = () => {
      // Pause render loop in background tabs to prevent unnecessary CPU/GPU work.
      if (document.visibilityState === 'hidden') {
        isPaused = true
        cancelAnimationFrame(animationFrameId)
      } else if (isPaused) {
        isPaused = false
        lastTimeRef.current = performance.now()
        animationFrameId = requestAnimationFrame(animate)
      }
    }

    document.addEventListener('visibilitychange', onVisibilityChange)

    return () => {
      isDisposed = true
      cancelAnimationFrame(animationFrameId)
      document.removeEventListener('visibilitychange', onVisibilityChange)
      container.removeEventListener('pointermove', handlePointerMove)
      container.removeEventListener('pointerleave', handlePointerLeave)
      resizeObserver.disconnect()

      realLogoMeshes.forEach((mesh) => {
        mesh.geometry.dispose()
        const mat = mesh.material as THREE.MeshBasicMaterial
        if (mat.map) mat.map.dispose()
        mat.dispose()
        scene.remove(mesh)
      })

      if (points) {
        points.geometry.dispose()
        if (shaderMaterial) shaderMaterial.dispose()
        scene.remove(points)
      }
      if (renderer) {
        renderer.dispose()
        if (renderer.domElement && container.contains(renderer.domElement)) {
          container.removeChild(renderer.domElement)
        }
      }
    }
  }, [])

  return (
    <div
      className="relative w-full h-[480px] md:h-[530px] lg:h-[570px] select-none overflow-visible flex items-center justify-center cursor-crosshair"
      onClick={handleCanvasClick}
    >
      {/* WebGL Particle Canvas Container */}
      <div
        ref={containerRef}
        className={`w-full h-full transition-opacity duration-700 ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Terminal Monospace Technology HUD / Tag Indicator */}
      <div className="absolute bottom-3 right-3 md:top-3 md:right-3 pointer-events-none z-20 transition-all duration-300 font-[family-name:var(--font-mono)]">
        {activeLogo && (
          <div className="flex flex-col items-end gap-1 bg-[var(--surface)]/90 backdrop-blur-md px-3.5 py-2 rounded-lg border border-[var(--border-strong)] shadow-2xl animate-in fade-in duration-200">
            <div className="flex items-center gap-2 text-[12px] font-semibold text-[var(--text-bright)]">
              <span
                className="w-2 h-2 rounded-full animate-pulse"
                style={{
                  backgroundColor: activeLogo.color,
                  boxShadow: `0 0 10px ${activeLogo.color}`,
                }}
              />
              <span style={{ color: activeLogo.color }}>&gt; {activeLogo.name}</span>
              <span className="text-[10px] text-[var(--text-dim)] font-normal">
                [{activeLogo.version}]
              </span>
            </div>
            <div className="text-[10.5px] text-[var(--text-dim)] flex items-center gap-2">
              <span>{activeLogo.category}</span>
              <span className="text-[var(--text-faint)]">·</span>
              <span className="text-[var(--accent)] text-[10px]">
                {isClickSpinning ? '↺ 360° spin' : 'click to reveal & spin'}
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default HeroConstellation
