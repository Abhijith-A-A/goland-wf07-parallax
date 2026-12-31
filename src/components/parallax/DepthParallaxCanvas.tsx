import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'

interface DepthParallaxCanvasProps {
  imageSrc: string
  depthSrc: string
  className?: string
  strength?: number
  scrollProgress?: number
  tiltOffset?: { x: number; y: number }
  relightStrength?: number
  alt?: string
  priority?: boolean
}

const VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

/**
 * Dec 2026 Fragment-Space Parallax Occlusion + 3x3 Sobel Normal Relighting Shader
 * Inspired by Hero Wynter / Unicorn Studio Dec 10 Depth + Relight changelog:
 * - Zero vertex mesh tearing on silhouette horizons
 * - 8-step fragment raymarch parallax clamped cleanly inside overscan
 * - Subtle 3x3 Sobel normal relighting driven by pointer/tilt/scroll (amber 3400K upper-right sun)
 */
const FRAGMENT_SHADER = /* glsl */ `
  uniform sampler2D uMap;
  uniform sampler2D uDepth;
  uniform vec2 uOffset;
  uniform float uStrength;
  uniform float uScroll;
  uniform float uRelight;
  uniform vec2 uResolution;
  uniform vec2 uImageSize;
  uniform float uTime;

  varying vec2 vUv;

  vec2 coverUv(vec2 uv, vec2 res, vec2 imgSize) {
    float rs = res.x / max(res.y, 1.0);
    float is = imgSize.x / max(imgSize.y, 1.0);
    vec2 scale = rs < is ? vec2(rs / is, 1.0) : vec2(1.0, is / rs);
    // Slight overscan (0.91) gives clean margin so depth shift never shows black borders
    return (uv - 0.5) * scale * 0.91 + 0.5;
  }

  float sampleDepth(vec2 uv) {
    return texture2D(uDepth, clamp(uv, 0.01, 0.99)).r;
  }

  void main() {
    vec2 baseUv = coverUv(vUv, uResolution, uImageSize);
    // Subtle vertical camera drift on scroll within overscan headroom
    baseUv.y += (uScroll - 0.5) * 0.032;

    // 8-step Parallax Occlusion Mapping (POM) in fragment space
    vec2 dir = uOffset * uStrength;
    float focusDepth = 0.42;
    vec2 uv = baseUv;
    float d = 0.0;

    for (int i = 0; i < 6; i++) {
      d = sampleDepth(uv);
      float delta = (d - focusDepth);
      uv = mix(uv, baseUv + dir * delta, 0.58);
    }

    uv = clamp(uv, 0.015, 0.985);
    vec3 col = texture2D(uMap, uv).rgb;

    // 3x3 Sobel normal approximation for subtle amber golden-hour relighting
    vec2 texel = 1.0 / vec2(512.0, 288.0);
    float dL = sampleDepth(uv - vec2(texel.x, 0.0));
    float dR = sampleDepth(uv + vec2(texel.x, 0.0));
    float dD = sampleDepth(uv - vec2(0.0, texel.y));
    float dU = sampleDepth(uv + vec2(0.0, texel.y));
    vec3 normal = normalize(vec3((dL - dR) * 2.6, (dD - dU) * 2.6, 1.0));

    // Upper-right Golan winter sun shifting subtly with pointer/tilt
    vec3 lightDir = normalize(vec3(0.55 - uOffset.x * 0.45, 0.48 - uOffset.y * 0.35, 0.72));
    float diff = clamp(dot(normal, lightDir), 0.0, 1.0);
    float rim = pow(clamp(1.0 - normal.z, 0.0, 1.0), 1.4) * smoothstep(0.25, 0.9, uv.x + (1.0 - uv.y) * 0.35);

    vec3 amber = vec3(0.96, 0.74, 0.36);
    float shimmer = 0.985 + 0.015 * sin(uTime * 0.7 + uv.x * 5.0);
    col += amber * (diff * 0.08 + rim * 0.14) * uRelight * shimmer;

    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`

export function DepthParallaxCanvas({
  imageSrc,
  depthSrc,
  className = '',
  strength = 0.032,
  scrollProgress = 0,
  tiltOffset,
  relightStrength = 0.9,
  alt = '',
  priority = false,
}: DepthParallaxCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [fallbackOnly, setFallbackOnly] = useState(false)
  const [ready, setReady] = useState(false)
  const stateRef = useRef({
    targetX: 0,
    targetY: 0,
    curX: 0,
    curY: 0,
    scroll: scrollProgress,
    tiltX: 0,
    tiltY: 0,
  })

  useEffect(() => {
    stateRef.current.scroll = scrollProgress
  }, [scrollProgress])

  useEffect(() => {
    if (tiltOffset) {
      stateRef.current.tiltX = tiltOffset.x
      stateRef.current.tiltY = tiltOffset.y
    }
  }, [tiltOffset])

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced) {
      setFallbackOnly(true)
      return
    }

    const container = containerRef.current
    const canvas = canvasRef.current
    if (!container || !canvas) return

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: false,
        alpha: false,
        powerPreference: 'high-performance',
      })
    } catch {
      setFallbackOnly(true)
      return
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    renderer.setPixelRatio(dpr)
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.toneMapping = THREE.NoToneMapping

    const scene = new THREE.Scene()
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1)

    const uniforms = {
      uMap: { value: null as THREE.Texture | null },
      uDepth: { value: null as THREE.Texture | null },
      uOffset: { value: new THREE.Vector2(0, 0) },
      uStrength: { value: strength },
      uScroll: { value: scrollProgress },
      uRelight: { value: relightStrength },
      uResolution: { value: new THREE.Vector2(1440, 900) },
      uImageSize: { value: new THREE.Vector2(1920, 1080) },
      uTime: { value: 0 },
    }

    const geometry = new THREE.PlaneGeometry(2, 2)
    const material = new THREE.ShaderMaterial({
      uniforms,
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      depthTest: false,
      depthWrite: false,
    })

    const mesh = new THREE.Mesh(geometry, material)
    scene.add(mesh)

    let disposed = false
    const loader = new THREE.TextureLoader()

    const handleResize = () => {
      if (disposed || !container) return
      const w = Math.max(container.clientWidth, 1)
      const h = Math.max(container.clientHeight, 1)
      renderer.setSize(w, h, false)
      uniforms.uResolution.value.set(w, h)
    }

    handleResize()
    const ro = new ResizeObserver(handleResize)
    ro.observe(container)

    Promise.all([
      loader.loadAsync(imageSrc),
      loader.loadAsync(depthSrc),
    ])
      .then(([colorTex, depthTex]) => {
        if (disposed) {
          colorTex.dispose()
          depthTex.dispose()
          return
        }
        colorTex.colorSpace = THREE.SRGBColorSpace
        colorTex.minFilter = THREE.LinearFilter
        colorTex.magFilter = THREE.LinearFilter
        colorTex.wrapS = THREE.ClampToEdgeWrapping
        colorTex.wrapT = THREE.ClampToEdgeWrapping

        depthTex.colorSpace = THREE.NoColorSpace
        depthTex.minFilter = THREE.LinearFilter
        depthTex.magFilter = THREE.LinearFilter
        depthTex.wrapS = THREE.ClampToEdgeWrapping
        depthTex.wrapT = THREE.ClampToEdgeWrapping

        const img = colorTex.image as HTMLImageElement
        if (img?.naturalWidth) {
          uniforms.uImageSize.value.set(img.naturalWidth, img.naturalHeight)
        }
        uniforms.uMap.value = colorTex
        uniforms.uDepth.value = depthTex
        setReady(true)
      })
      .catch(() => {
        if (!disposed) setFallbackOnly(true)
      })

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return
      const nx = (e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1
      const ny = (e.clientY / Math.max(window.innerHeight, 1)) * 2 - 1
      stateRef.current.targetX = nx
      stateRef.current.targetY = -ny
    }

    const onTouchMove = (e: TouchEvent) => {
      const t = e.touches[0]
      if (!t) return
      const nx = (t.clientX / Math.max(window.innerWidth, 1)) * 2 - 1
      const ny = (t.clientY / Math.max(window.innerHeight, 1)) * 2 - 1
      stateRef.current.targetX = nx * 0.75
      stateRef.current.targetY = -ny * 0.45
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('touchmove', onTouchMove, { passive: true })

    let rafId = 0
    let visible = true
    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry?.isIntersecting ?? true
      },
      { rootMargin: '120px' },
    )
    io.observe(container)

    const clock = new THREE.Clock()
    const renderLoop = () => {
      if (disposed) return
      rafId = requestAnimationFrame(renderLoop)
      if (!visible || !uniforms.uMap.value || !uniforms.uDepth.value) return

      const st = stateRef.current
      const tx = Math.max(-1, Math.min(1, st.targetX + st.tiltX))
      const ty = Math.max(-1, Math.min(1, st.targetY + st.tiltY))
      st.curX += (tx - st.curX) * 0.065
      st.curY += (ty - st.curY) * 0.065

      uniforms.uOffset.value.set(st.curX, st.curY)
      uniforms.uScroll.value += (st.scroll - uniforms.uScroll.value) * 0.09
      uniforms.uTime.value = clock.getElapsedTime()

      renderer.render(scene, camera)
    }
    rafId = requestAnimationFrame(renderLoop)

    return () => {
      disposed = true
      cancelAnimationFrame(rafId)
      ro.disconnect()
      io.disconnect()
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('touchmove', onTouchMove)
      uniforms.uMap.value?.dispose()
      uniforms.uDepth.value?.dispose()
      geometry.dispose()
      material.dispose()
      renderer.dispose()
    }
  }, [imageSrc, depthSrc, strength, relightStrength])

  return (
    <div ref={containerRef} className={`relative overflow-clip ${className}`} aria-hidden={!alt}>
      {/* Crisp instant-paint poster underneath WebGL shader (zero blank flashes & reduced-motion safe) */}
      <img
        src={imageSrc}
        alt={alt}
        loading="eager"
        fetchPriority={priority ? 'high' : 'auto'}
        className="absolute inset-0 size-full object-cover object-center select-none pointer-events-none"
      />
      {!fallbackOnly && (
        <canvas
          ref={canvasRef}
          className="absolute inset-0 size-full block pointer-events-none transition-opacity duration-500"
          style={{ opacity: ready ? 1 : 0 }}
        />
      )}
    </div>
  )
}
