import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Building2 } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export interface BuildingHotspot {
  id: string;
  buildingId: number;
  nameAr: string;
  nameEn: string;
  unitsLabelAr: string;
  unitsLabelEn: string;
  floors: number;
  /** Normalized SVG polygon points in 1000×562.5 (16:9) coordinate space tracing the real building */
  polygon: string;
  /** Pin anchor directly above the building roof in normalized 0..1 coordinates */
  pin: { x: number; y: number };
  /** Camera focus center when clicking this building (normalized -0.5..0.5) */
  focus: { x: number; y: number };
}

interface ExteriorDepthStageProps {
  imageUrl: string;
  buildings: BuildingHotspot[];
  selectedBuildingId: string;
  onSelectBuilding: (building: BuildingHotspot) => void;
  zoom: number;
  pan: { x: number; y: number };
  onPanChange: (nextPan: { x: number; y: number }) => void;
  isDarkTheme: boolean;
}

function canCreateWebGLContext(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return false;
    const loseExt = gl.getExtension('WEBGL_lose_context');
    loseExt?.loseContext();
    return true;
  } catch {
    return false;
  }
}

const VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

/**
 * Genuine 2.5D Optical Depth-Parallax WebGL Shader:
 * Computes a realistic architectural perspective depth field (near foreground boulevard,
 * raised mid-ground residential building volumes, far horizon sky) and displaces UVs
 * smoothly with damped cursor tilt + camera zoom & pan while preserving 100% photographic sharpness.
 */
const FRAGMENT_SHADER = /* glsl */ `
  uniform sampler2D uTexture;
  uniform vec2 uParallax;
  uniform float uZoom;
  uniform vec2 uPan;
  uniform vec2 uResolution;
  uniform vec2 uImageSize;
  uniform float uDarkTint;
  varying vec2 vUv;

  vec2 coverUv(vec2 uv) {
    float screenAspect = uResolution.x / max(uResolution.y, 1.0);
    float imgAspect = uImageSize.x / max(uImageSize.y, 1.0);
    vec2 scale = vec2(1.0);
    if (screenAspect > imgAspect) {
      scale.y = imgAspect / screenAspect;
    } else {
      scale.x = screenAspect / imgAspect;
    }
    return (uv - 0.5) * scale + 0.5;
  }

  float architecturalDepth(vec2 uv) {
    float groundNear = smoothstep(0.45, 0.0, uv.y) * 0.95;
    float buildingBand = smoothstep(0.18, 0.36, uv.y) * (1.0 - smoothstep(0.58, 0.78, uv.y)) * 0.58;
    float skyFar = 0.04;
    return max(max(groundNear, buildingBand), skyFar);
  }

  void main() {
    vec2 baseUv = coverUv(vUv);
    vec2 zoomedUv = (baseUv - 0.5) / max(uZoom, 1.0) + 0.5 + uPan;
    float depth = architecturalDepth(zoomedUv);
    vec2 parallaxOffset = uParallax * (depth - 0.35) * vec2(0.022, 0.014);
    vec2 finalUv = clamp(zoomedUv + parallaxOffset, vec2(0.002), vec2(0.998));

    vec3 col = texture2D(uTexture, finalUv).rgb;

    if (uDarkTint > 0.001) {
      vec3 duskCol = col * vec3(0.84, 0.76, 0.80);
      col = mix(col, duskCol, uDarkTint * 0.45);
    }

    gl_FragColor = vec4(col, 1.0);
  }
`;

/**
 * Photorealistic Hybrid 2.5D Exterior Stage:
 * - Primary engine: Three.js WebGL GLSL depth-parallax shader when WebGL is available.
 * - Automatic resilient fallback: GPU-accelerated 2.5D perspective-parallax architectural layer
 *   so photorealistic buildings, zoom, drag-pan, and interactive building polygons always render
 *   at full visual fidelity with zero console errors even if a browser disables WebGL.
 */
export const ExteriorDepthStage: React.FC<ExteriorDepthStageProps> = ({
  imageUrl,
  buildings,
  selectedBuildingId,
  onSelectBuilding,
  zoom,
  pan,
  onPanChange,
  isDarkTheme,
}) => {
  const { t } = useLanguage();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasHostRef = useRef<HTMLDivElement | null>(null);

  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [webglReady, setWebglReady] = useState<boolean>(false);
  const [renderParallax, setRenderParallax] = useState({ x: 0, y: 0 });
  const [stageSize, setStageSize] = useState({ w: 1200, h: 675 });
  const [imageDims, setImageDims] = useState({ w: 1600, h: 900 });

  const zoomRef = useRef(zoom);
  const panRef = useRef(pan);
  const darkRef = useRef(isDarkTheme);
  const uniformsRef = useRef<{
    uTexture: { value: THREE.Texture | null };
    uParallax: { value: THREE.Vector2 };
    uZoom: { value: number };
    uPan: { value: THREE.Vector2 };
    uResolution: { value: THREE.Vector2 };
    uImageSize: { value: THREE.Vector2 };
    uDarkTint: { value: number };
  } | null>(null);
  const texturesCacheRef = useRef<Map<string, THREE.Texture>>(new Map());
  const targetParallaxRef = useRef({ x: 0, y: 0 });
  const smoothParallaxRef = useRef({ x: 0, y: 0 });

  zoomRef.current = zoom;
  panRef.current = pan;
  darkRef.current = isDarkTheme;

  // Measure container reliably in both WebGL and CSS-2.5D modes
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const updateSize = () => {
      if (el.clientWidth > 0 && el.clientHeight > 0) {
        setStageSize({ w: el.clientWidth, h: el.clientHeight });
      }
    };
    updateSize();
    const ro = new ResizeObserver(updateSize);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Swap exterior photorealistic texture cleanly when switching districts (WebGL mode)
  useEffect(() => {
    const uniforms = uniformsRef.current;
    if (!uniforms) return;

    const cached = texturesCacheRef.current.get(imageUrl);
    if (cached) {
      uniforms.uTexture.value = cached;
      const img = cached.image as HTMLImageElement | undefined;
      if (img?.width && img?.height) {
        uniforms.uImageSize.value.set(img.width, img.height);
        setImageDims({ w: img.width, h: img.height });
      }
      setWebglReady(true);
      return;
    }

    const loader = new THREE.TextureLoader();
    loader.load(imageUrl, (tex) => {
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.minFilter = THREE.LinearFilter;
      tex.magFilter = THREE.LinearFilter;
      texturesCacheRef.current.set(imageUrl, tex);
      if (uniformsRef.current) {
        uniformsRef.current.uTexture.value = tex;
        const img = tex.image as HTMLImageElement | undefined;
        if (img?.width && img?.height) {
          uniformsRef.current.uImageSize.value.set(img.width, img.height);
          setImageDims({ w: img.width, h: img.height });
        }
        setWebglReady(true);
      }
    });
  }, [imageUrl]);

  // Initialize Three.js WebGL 2.5D Renderer (or smooth RAF 2.5D CSS parallax loop if WebGL is disabled)
  useEffect(() => {
    const host = canvasHostRef.current;
    if (!host) return;

    let rafId = 0;

    if (!canCreateWebGLContext()) {
      // Smooth 2.5D parallax damping loop without creating a failing WebGL context
      let tick = 0;
      const animateCssFallback = () => {
        rafId = window.requestAnimationFrame(animateCssFallback);
        smoothParallaxRef.current.x += (targetParallaxRef.current.x - smoothParallaxRef.current.x) * 0.08;
        smoothParallaxRef.current.y += (targetParallaxRef.current.y - smoothParallaxRef.current.y) * 0.08;
        tick++;
        if (tick % 2 === 0) {
          setRenderParallax({
            x: smoothParallaxRef.current.x,
            y: smoothParallaxRef.current.y,
          });
        }
      };
      animateCssFallback();
      return () => window.cancelAnimationFrame(rafId);
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    } catch {
      return;
    }

    const w = host.clientWidth || 1200;
    const h = host.clientHeight || 675;
    setStageSize({ w, h });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    host.appendChild(renderer.domElement);

    const handleContextLost = (ev: Event) => {
      ev.preventDefault();
      setWebglReady(false);
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost, false);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const uniforms = {
      uTexture: { value: null as THREE.Texture | null },
      uParallax: { value: new THREE.Vector2(0, 0) },
      uZoom: { value: zoomRef.current },
      uPan: { value: new THREE.Vector2(panRef.current.x, panRef.current.y) },
      uResolution: { value: new THREE.Vector2(w, h) },
      uImageSize: { value: new THREE.Vector2(1600, 900) },
      uDarkTint: { value: darkRef.current ? 1 : 0 },
    };
    uniformsRef.current = uniforms;

    const loader = new THREE.TextureLoader();
    loader.load(imageUrl, (tex) => {
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.minFilter = THREE.LinearFilter;
      tex.magFilter = THREE.LinearFilter;
      texturesCacheRef.current.set(imageUrl, tex);
      uniforms.uTexture.value = tex;
      const img = tex.image as HTMLImageElement | undefined;
      if (img?.width && img?.height) {
        uniforms.uImageSize.value.set(img.width, img.height);
        setImageDims({ w: img.width, h: img.height });
      }
      setWebglReady(true);
    });

    const geo = new THREE.PlaneGeometry(2, 2);
    const mat = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      uniforms,
    });
    const quad = new THREE.Mesh(geo, mat);
    scene.add(quad);

    const ro = new ResizeObserver((entries) => {
      const rect = entries[0]?.contentRect;
      if (!rect || rect.width === 0 || rect.height === 0) return;
      renderer.setSize(rect.width, rect.height);
      uniforms.uResolution.value.set(rect.width, rect.height);
      setStageSize({ w: rect.width, h: rect.height });
    });
    ro.observe(host);

    let currentZoom = zoomRef.current;
    const currentPan = new THREE.Vector2(panRef.current.x, panRef.current.y);
    let currentDark = darkRef.current ? 1 : 0;
    let tick = 0;

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);

      uniforms.uParallax.value.x += (targetParallaxRef.current.x - uniforms.uParallax.value.x) * 0.065;
      uniforms.uParallax.value.y += (targetParallaxRef.current.y - uniforms.uParallax.value.y) * 0.065;

      currentZoom += (zoomRef.current - currentZoom) * 0.09;
      uniforms.uZoom.value = currentZoom;

      currentPan.x += (panRef.current.x - currentPan.x) * 0.09;
      currentPan.y += (panRef.current.y - currentPan.y) * 0.09;
      uniforms.uPan.value.copy(currentPan);

      const targetDark = darkRef.current ? 1 : 0;
      currentDark += (targetDark - currentDark) * 0.08;
      uniforms.uDarkTint.value = currentDark;

      if (uniforms.uTexture.value) {
        renderer.render(scene, camera);
      }

      tick++;
      if (tick % 2 === 0) {
        setRenderParallax({
          x: uniforms.uParallax.value.x,
          y: uniforms.uParallax.value.y,
        });
      }
    };

    animate();

    return () => {
      window.cancelAnimationFrame(rafId);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      ro.disconnect();
      geo.dispose();
      mat.dispose();
      texturesCacheRef.current.forEach((tx) => tx.dispose());
      texturesCacheRef.current.clear();
      uniformsRef.current = null;
      renderer.dispose();
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, []);

  // Drag-to-pan + 2.5D mouse parallax handling
  const draggingRef = useRef(false);
  const lastPtrRef = useRef({ x: 0, y: 0 });
  const dragMovedRef = useRef(0);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button, a')) return;
    draggingRef.current = true;
    dragMovedRef.current = 0;
    lastPtrRef.current = { x: e.clientX, y: e.clientY };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = -(((e.clientY - rect.top) / rect.height - 0.5) * 2);
    targetParallaxRef.current = { x: nx, y: ny };

    if (draggingRef.current && zoom > 1.02) {
      const dx = (e.clientX - lastPtrRef.current.x) / rect.width;
      const dy = (e.clientY - lastPtrRef.current.y) / rect.height;
      dragMovedRef.current += Math.hypot(dx, dy);
      lastPtrRef.current = { x: e.clientX, y: e.clientY };

      const maxPan = ((zoom - 1) / (2 * zoom)) * 0.92;
      onPanChange({
        x: Math.max(-maxPan, Math.min(maxPan, pan.x - dx / zoom)),
        y: Math.max(-maxPan, Math.min(maxPan, pan.y + dy / zoom)),
      });
    }
  };

  const handlePointerUp = () => {
    draggingRef.current = false;
  };

  const handlePointerLeave = () => {
    draggingRef.current = false;
    targetParallaxRef.current = { x: 0, y: 0 };
  };

  // Exact cover-fitted stage geometry matching WebGL coverUv + zoom + pan
  const screenAspect = stageSize.w / Math.max(stageSize.h, 1);
  const imgAspect = imageDims.w / Math.max(imageDims.h, 1);
  const coverW = screenAspect > imgAspect ? stageSize.w : stageSize.h * imgAspect;
  const coverH = screenAspect > imgAspect ? stageSize.w / imgAspect : stageSize.h;

  // Match building-band depth parallax shift so vector polygons stay pixel-locked onto buildings
  const shiftX = -pan.x * coverW * zoom - renderParallax.x * 0.23 * 0.022 * coverW;
  const shiftY = pan.y * coverH * zoom + renderParallax.y * 0.23 * 0.014 * coverH;

  // Subtle 2.5D camera tilt for CSS fallback mode (keeps full edge coverage with 1.03 base scale)
  const fallbackScale = webglReady ? zoom : zoom * 1.03;
  const fallbackTiltX = webglReady ? 0 : renderParallax.y * 1.35;
  const fallbackTiltY = webglReady ? 0 : -renderParallax.x * 1.65;

  const activeBuilding =
    buildings.find((b) => b.id === selectedBuildingId) ?? buildings[0];

  return (
    <div
      ref={containerRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerLeave}
      className={`relative h-full w-full overflow-hidden select-none bg-[#21191E] ${
        zoom > 1.02 ? 'cursor-grab active:cursor-grabbing' : 'cursor-default'
      }`}
    >
      {/* Photorealistic Base & Resilient 2.5D Perspective-Parallax Layer (instant frame-1 render + WebGL-off fallback) */}
      <div
        className={`pointer-events-none absolute left-1/2 top-1/2 z-0 transition-opacity duration-500 ${
          webglReady ? 'opacity-0' : 'opacity-100'
        }`}
        style={{
          width: `${coverW}px`,
          height: `${coverH}px`,
          transform: `translate(-50%, -50%) perspective(1400px) translate3d(${shiftX.toFixed(1)}px, ${shiftY.toFixed(1)}px, 0) rotateX(${fallbackTiltX.toFixed(2)}deg) rotateY(${fallbackTiltY.toFixed(2)}deg) scale(${fallbackScale.toFixed(4)})`,
          transition: draggingRef.current ? 'none' : 'transform 460ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        <img
          src={imageUrl}
          alt={t('منظور جوي واقعي للمجمع السكني في الرياض', 'Photorealistic aerial residential compound view in Riyadh')}
          draggable={false}
          onLoad={(e) => {
            const img = e.currentTarget;
            if (img.naturalWidth && img.naturalHeight) {
              setImageDims({ w: img.naturalWidth, h: img.naturalHeight });
            }
          }}
          className="h-full w-full object-cover"
          style={{
            filter: isDarkTheme ? 'brightness(0.86) contrast(1.04) saturate(0.92)' : 'none',
            transition: 'filter 360ms ease',
          }}
        />
      </div>

      {/* Three.js WebGL 2.5D Depth-Parallax Canvas (smoothly takes over when WebGL is active) */}
      <div
        ref={canvasHostRef}
        className={`absolute inset-0 z-[2] transition-opacity duration-300 ${
          webglReady ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      />

      {/* Pixel-Locked Interactive Architectural Building Selection Layer */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 z-10"
        style={{
          width: `${coverW}px`,
          height: `${coverH}px`,
          transform: `translate(-50%, -50%) perspective(1400px) translate3d(${shiftX.toFixed(1)}px, ${shiftY.toFixed(1)}px, 0) rotateX(${fallbackTiltX.toFixed(2)}deg) rotateY(${fallbackTiltY.toFixed(2)}deg) scale(${fallbackScale.toFixed(4)})`,
          transition: draggingRef.current ? 'none' : 'transform 460ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        <svg
          viewBox="0 0 1000 562.5"
          className="h-full w-full overflow-visible"
          aria-label={t('مناطق اختيار المباني التفاعلية', 'Interactive building selection regions')}
        >
          <defs>
            <filter id="mashiArchGlow" x="-15%" y="-15%" width="130%" height="130%">
              <feGaussianBlur stdDeviation="3.2" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {buildings.map((b) => {
            const isSelected = b.id === selectedBuildingId;
            const isHovered = b.id === hoveredId;

            return (
              <g
                key={b.id}
                role="button"
                tabIndex={0}
                aria-label={t(`${b.nameAr} — ${b.unitsLabelAr}`, `${b.nameEn} — ${b.unitsLabelEn}`)}
                onMouseEnter={() => setHoveredId(b.id)}
                onMouseLeave={() => setHoveredId((prev) => (prev === b.id ? null : prev))}
                onClick={(e) => {
                  e.stopPropagation();
                  if (dragMovedRef.current < 0.015) onSelectBuilding(b);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectBuilding(b);
                  }
                }}
                className="pointer-events-auto cursor-pointer outline-none"
              >
                <polygon
                  points={b.polygon}
                  fill={
                    isSelected
                      ? 'rgba(247, 238, 238, 0.14)'
                      : isHovered
                      ? 'rgba(209, 139, 145, 0.18)'
                      : 'rgba(255, 255, 255, 0.001)'
                  }
                  stroke={
                    isSelected
                      ? '#F7EEEE'
                      : isHovered
                      ? '#E8C4C5'
                      : 'rgba(247, 238, 238, 0)'
                  }
                  strokeWidth={isSelected ? '2.4' : isHovered ? '1.8' : '0'}
                  strokeLinejoin="round"
                  filter={isSelected || isHovered ? 'url(#mashiArchGlow)' : undefined}
                  className="transition-all duration-300"
                />
              </g>
            );
          })}
        </svg>

        {/* Reference-Matched Floating Building Pin Badge anchored directly over the selected building */}
        {activeBuilding && (
          <button
            type="button"
            onClick={() => onSelectBuilding(activeBuilding)}
            style={{
              left: `${activeBuilding.pin.x * 100}%`,
              top: `${activeBuilding.pin.y * 100}%`,
              transform: `translate(-50%, -100%) scale(${(1 / Math.max(fallbackScale, 1)).toFixed(3)})`,
            }}
            className="pointer-events-auto absolute z-20 flex flex-col items-center group cursor-pointer"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-[#E8C4C5]/50 bg-[#30232A]/92 px-4 py-2 text-xs font-semibold text-[#F7EEEE] shadow-[0_14px_34px_-8px_rgba(33,25,30,0.7)] backdrop-blur-md transition-transform group-hover:scale-105 whitespace-nowrap">
              <Building2 className="h-3.5 w-3.5 text-[#E8C4C5]" />
              <span>{t(activeBuilding.nameAr, activeBuilding.nameEn)}</span>
              <span className="text-[10.5px] font-medium text-[#E8C4C5] border-s border-[#E8C4C5]/30 ps-2">
                {t(activeBuilding.unitsLabelAr, activeBuilding.unitsLabelEn)}
              </span>
            </span>
            <span className="h-0 w-0 border-x-[6px] border-x-transparent border-t-[7px] border-t-[#E8C4C5]" />
          </button>
        )}
      </div>

      {/* Subtle Editorial Atmospheric Vignette to Keep Floating UI Razor-Legible */}
      <div className="pointer-events-none absolute inset-0 z-[15] bg-gradient-to-t from-[#21191E]/68 via-transparent to-[#21191E]/20" />
    </div>
  );
};
