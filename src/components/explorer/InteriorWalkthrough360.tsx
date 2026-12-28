import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { ArrowLeft, ArrowRight, Compass, Eye, LayoutGrid, Move3d } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export type RoomId = 'living' | 'bedroom' | 'kitchen';

interface RoomHotspot {
  target: RoomId;
  /** 3D unit vector for WebGL sphere projection */
  dir: [number, number, number];
  /** Yaw/pitch angles (deg) for resilient panoramic fallback projection */
  yawDeg: number;
  pitchDeg: number;
}

interface RoomConfig {
  id: RoomId;
  titleAr: string;
  titleEn: string;
  panoramaUrl: string;
  initialLon: number;
  hotspots: RoomHotspot[];
}

const ROOMS: Record<RoomId, RoomConfig> = {
  living: {
    id: 'living',
    titleAr: 'الصالة الرئيسية والشرفة',
    titleEn: 'Living Lounge & Balcony',
    panoramaUrl: '/panoramas/living.jpg',
    initialLon: 10,
    hotspots: [
      { target: 'bedroom', dir: [0.85, -0.06, -0.52], yawDeg: 42, pitchDeg: -4 },
      { target: 'kitchen', dir: [-0.82, -0.08, -0.56], yawDeg: -36, pitchDeg: -5 },
    ],
  },
  bedroom: {
    id: 'bedroom',
    titleAr: 'غرفة النوم الرئيسية',
    titleEn: 'Master Bedroom Suite',
    panoramaUrl: '/panoramas/bedroom.jpg',
    initialLon: -15,
    hotspots: [
      { target: 'living', dir: [-0.86, -0.06, 0.5], yawDeg: -38, pitchDeg: -4 },
      { target: 'kitchen', dir: [0.76, -0.08, 0.64], yawDeg: 44, pitchDeg: -6 },
    ],
  },
  kitchen: {
    id: 'kitchen',
    titleAr: 'المطبخ المفتوح ومنطقة الطعام',
    titleEn: 'Open Kitchen & Dining',
    panoramaUrl: '/panoramas/kitchen.jpg',
    initialLon: 20,
    hotspots: [
      { target: 'living', dir: [0.84, -0.06, 0.54], yawDeg: 46, pitchDeg: -4 },
      { target: 'bedroom', dir: [-0.78, -0.08, 0.62], yawDeg: -26, pitchDeg: -6 },
    ],
  },
};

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

function normalizeAngleDelta(deg: number): number {
  let d = ((deg + 180) % 360 + 360) % 360 - 180;
  if (d < -180) d += 360;
  return d;
}

interface InteriorWalkthrough360Props {
  fov: number;
  apartmentTitle: string;
  onBackToFloorPlan: () => void;
}

/**
 * Genuine Three.js WebGL 360° Equirectangular Spherical Panorama Walkthrough
 * with smooth inertial mouse & touch drag-to-look, FOV zoom, 3D-projected
 * room-to-room hotspots, and clear return to the apartment floor plan.
 *
 * Includes a seamless interactive 360° panoramic loop fallback if WebGL is disabled
 * by the browser so rooms, dragging, zooming, and hotspots always function cleanly.
 */
export const InteriorWalkthrough360: React.FC<InteriorWalkthrough360Props> = ({
  fov,
  apartmentTitle,
  onBackToFloorPlan,
}) => {
  const { isRtl, t } = useLanguage();
  const BackIcon = isRtl ? ArrowRight : ArrowLeft;

  const [activeRoom, setActiveRoom] = useState<RoomId>('living');
  const [loading, setLoading] = useState<boolean>(true);
  const [useFallback, setUseFallback] = useState<boolean>(false);
  const [fallbackView, setFallbackView] = useState({ lon: ROOMS.living.initialLon, lat: -2 });
  const [hotspotPositions, setHotspotPositions] = useState<
    Array<{ target: RoomId; x: number; y: number; visible: boolean }>
  >([]);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const fovRef = useRef<number>(fov);
  const roomRef = useRef<RoomId>(activeRoom);
  const materialRef = useRef<THREE.MeshBasicMaterial | null>(null);
  const texturesCacheRef = useRef<Map<string, THREE.Texture>>(new Map());
  const lonTargetRef = useRef<number>(ROOMS.living.initialLon);
  const latTargetRef = useRef<number>(-2);

  fovRef.current = fov;
  roomRef.current = activeRoom;

  // Room switching for WebGL mode OR Fallback mode
  useEffect(() => {
    const room = ROOMS[activeRoom];
    lonTargetRef.current = room.initialLon;
    latTargetRef.current = -2;

    if (useFallback) {
      setLoading(true);
      const img = new Image();
      img.onload = () => setLoading(false);
      img.onerror = () => setLoading(false);
      img.src = room.panoramaUrl;
      return;
    }

    const mat = materialRef.current;
    if (!mat) return;

    const cached = texturesCacheRef.current.get(room.panoramaUrl);
    if (cached) {
      mat.map = cached;
      mat.needsUpdate = true;
      setLoading(false);
      return;
    }

    setLoading(true);
    const loader = new THREE.TextureLoader();
    loader.load(
      room.panoramaUrl,
      (tex) => {
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.minFilter = THREE.LinearFilter;
        tex.magFilter = THREE.LinearFilter;
        texturesCacheRef.current.set(room.panoramaUrl, tex);
        if (materialRef.current && roomRef.current === activeRoom) {
          materialRef.current.map = tex;
          materialRef.current.needsUpdate = true;
          setLoading(false);
        }
      },
      undefined,
      () => setLoading(false)
    );
  }, [activeRoom, useFallback]);

  // Initialize Three.js WebGL 360° Sphere OR Seamless Interactive Panoramic Loop Fallback
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const webglSupported = canCreateWebGLContext();

    if (!webglSupported) {
      setUseFallback(true);
      const initialRoom = ROOMS[roomRef.current];
      const img = new Image();
      img.onload = () => setLoading(false);
      img.onerror = () => setLoading(false);
      img.src = initialRoom.panoramaUrl;

      let lon = initialRoom.initialLon;
      let lat = -2;
      let isDragging = false;
      let startX = 0;
      let startY = 0;
      let startLon = lon;
      let startLat = lat;
      let userInteracted = false;

      const onPointerDown = (e: PointerEvent) => {
        if ((e.target as HTMLElement).closest('button, a')) return;
        isDragging = true;
        userInteracted = true;
        startX = e.clientX;
        startY = e.clientY;
        startLon = lonTargetRef.current;
        startLat = latTargetRef.current;
      };

      const onPointerMove = (e: PointerEvent) => {
        if (!isDragging) return;
        lonTargetRef.current = startLon + (startX - e.clientX) * 0.22;
        latTargetRef.current = Math.max(-18, Math.min(18, startLat + (e.clientY - startY) * 0.1));
      };

      const onPointerUp = () => {
        isDragging = false;
      };

      container.addEventListener('pointerdown', onPointerDown);
      window.addEventListener('pointermove', onPointerMove, { passive: true });
      window.addEventListener('pointerup', onPointerUp);

      let frameTick = 0;
      let rafId = 0;

      const animateFallback = () => {
        rafId = window.requestAnimationFrame(animateFallback);
        if (!isDragging && !userInteracted) {
          lonTargetRef.current += 0.045;
        }
        lon += (lonTargetRef.current - lon) * 0.09;
        lat += (latTargetRef.current - lat) * 0.09;

        frameTick++;
        if (frameTick % 2 === 0) {
          setFallbackView({ lon, lat });
          const curRoom = ROOMS[roomRef.current];
          const w = container.clientWidth || 960;
          const h = container.clientHeight || 560;
          const hFov = Math.max(70, fovRef.current * 1.45);
          const vFov = Math.max(46, fovRef.current * 0.9);
          const nextSpots = curRoom.hotspots.map((hs) => {
            const dLon = normalizeAngleDelta(hs.yawDeg - lon);
            const dLat = hs.pitchDeg - lat;
            const nx = dLon / (hFov * 0.5);
            const ny = -dLat / (vFov * 0.5);
            const visible = Math.abs(nx) <= 0.88 && Math.abs(ny) <= 0.78;
            return {
              target: hs.target,
              x: (nx * 0.5 + 0.5) * w,
              y: (ny * 0.5 + 0.5) * h,
              visible,
            };
          });
          setHotspotPositions(nextSpots);
        }
      };

      animateFallback();

      return () => {
        window.cancelAnimationFrame(rafId);
        container.removeEventListener('pointerdown', onPointerDown);
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('pointerup', onPointerUp);
      };
    }

    // Genuine Three.js WebGL 360° Sphere Renderer
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    } catch {
      setUseFallback(true);
      setLoading(false);
      return;
    }

    const width = container.clientWidth || 960;
    const height = container.clientHeight || 560;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.cursor = 'grab';
    renderer.domElement.style.touchAction = 'none';
    container.appendChild(renderer.domElement);

    const handleContextLost = (ev: Event) => {
      ev.preventDefault();
      setUseFallback(true);
      setLoading(false);
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost, false);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(fovRef.current, width / height, 0.1, 200);
    camera.position.set(0, 0, 0.01);

    const sphereGeo = new THREE.SphereGeometry(60, 64, 48);
    sphereGeo.scale(-1, 1, 1);

    const sphereMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    materialRef.current = sphereMat;
    const sphere = new THREE.Mesh(sphereGeo, sphereMat);
    scene.add(sphere);

    const initialRoom = ROOMS[roomRef.current];
    const loader = new THREE.TextureLoader();
    loader.load(
      initialRoom.panoramaUrl,
      (tex) => {
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.minFilter = THREE.LinearFilter;
        tex.magFilter = THREE.LinearFilter;
        texturesCacheRef.current.set(initialRoom.panoramaUrl, tex);
        sphereMat.map = tex;
        sphereMat.needsUpdate = true;
        setLoading(false);
      },
      undefined,
      () => setLoading(false)
    );

    let lon = initialRoom.initialLon;
    let lat = -3;
    let latTarget = -3;
    let isDragging = false;
    let startX = 0;
    let startY = 0;
    let startLon = lon;
    let startLat = lat;
    let userInteracted = false;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      userInteracted = true;
      startX = e.clientX;
      startY = e.clientY;
      startLon = lonTargetRef.current;
      startLat = latTarget;
      renderer.domElement.style.cursor = 'grabbing';
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      lonTargetRef.current = startLon + (startX - e.clientX) * 0.16;
      latTarget = Math.max(-28, Math.min(28, startLat + (e.clientY - startY) * 0.12));
    };

    const onPointerUp = () => {
      isDragging = false;
      renderer.domElement.style.cursor = 'grab';
    };

    const domEl = renderer.domElement;
    domEl.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp);

    const ro = new ResizeObserver((entries) => {
      const rect = entries[0]?.contentRect;
      if (!rect || rect.width === 0 || rect.height === 0) return;
      camera.aspect = rect.width / rect.height;
      camera.updateProjectionMatrix();
      renderer.setSize(rect.width, rect.height);
    });
    ro.observe(container);

    const lookTarget = new THREE.Vector3();
    const projVec = new THREE.Vector3();
    let frameTick = 0;
    let rafId = 0;

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);

      if (!isDragging && !userInteracted) {
        lonTargetRef.current += 0.04;
      }

      lon += (lonTargetRef.current - lon) * 0.08;
      lat += (latTarget - lat) * 0.08;

      if (Math.abs(camera.fov - fovRef.current) > 0.05) {
        camera.fov += (fovRef.current - camera.fov) * 0.12;
        camera.updateProjectionMatrix();
      }

      const phi = THREE.MathUtils.degToRad(90 - lat);
      const theta = THREE.MathUtils.degToRad(lon);
      lookTarget.set(
        Math.sin(phi) * Math.cos(theta),
        Math.cos(phi),
        Math.sin(phi) * Math.sin(theta)
      );
      camera.lookAt(lookTarget);

      renderer.render(scene, camera);

      frameTick++;
      if (frameTick % 2 === 0) {
        const curRoom = ROOMS[roomRef.current];
        const w = container.clientWidth;
        const h = container.clientHeight;
        const nextSpots = curRoom.hotspots.map((hs) => {
          projVec.set(hs.dir[0] * 30, hs.dir[1] * 30, hs.dir[2] * 30).project(camera);
          const visible = projVec.z < 1 && Math.abs(projVec.x) <= 0.9 && Math.abs(projVec.y) <= 0.82;
          return {
            target: hs.target,
            x: (projVec.x * 0.5 + 0.5) * w,
            y: (-projVec.y * 0.5 + 0.5) * h,
            visible,
          };
        });
        setHotspotPositions(nextSpots);
      }
    };

    animate();

    return () => {
      window.cancelAnimationFrame(rafId);
      domEl.removeEventListener('webglcontextlost', handleContextLost);
      domEl.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      ro.disconnect();

      sphereGeo.dispose();
      sphereMat.dispose();
      texturesCacheRef.current.forEach((tx) => tx.dispose());
      texturesCacheRef.current.clear();
      materialRef.current = null;
      renderer.dispose();
      if (domEl.parentNode === container) {
        container.removeChild(domEl);
      }
    };
  }, []);

  const currentRoom = ROOMS[activeRoom];
  const zoomPercent = Math.round(118 + (72 - fov) * 1.45);
  const bgPosX = (-fallbackView.lon * 7.5).toFixed(1);
  const bgPosY = Math.max(15, Math.min(85, 50 + fallbackView.lat * 1.35)).toFixed(1);

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#21191E] select-none">
      {/* Three.js WebGL 360° Sphere Host + Resilient Panoramic Loop Surface */}
      <div
        ref={containerRef}
        className={`h-full w-full ${useFallback ? 'cursor-grab active:cursor-grabbing touch-none' : ''}`}
        style={
          useFallback
            ? {
                backgroundImage: `url(${currentRoom.panoramaUrl})`,
                backgroundRepeat: 'repeat-x',
                backgroundSize: `auto ${zoomPercent}%`,
                backgroundPosition: `${bgPosX}px ${bgPosY}%`,
              }
            : undefined
        }
      />

      {/* 3D Spatial Room-to-Room Navigation Hotspots */}
      {hotspotPositions.map((hs) => {
        if (!hs.visible) return null;
        const roomMeta = ROOMS[hs.target];
        return (
          <button
            key={hs.target}
            type="button"
            onClick={() => setActiveRoom(hs.target)}
            style={{
              left: `${hs.x.toFixed(1)}px`,
              top: `${hs.y.toFixed(1)}px`,
            }}
            className="absolute z-20 -translate-x-1/2 -translate-y-1/2 inline-flex items-center gap-2 rounded-full border border-[#E8C4C5]/60 bg-[#532E3A]/92 px-3.5 py-2 text-xs font-semibold text-[#F7EEEE] shadow-xl backdrop-blur-md hover:bg-[#C77C82] hover:scale-105 transition-all cursor-pointer"
          >
            <span className="flex h-2.5 w-2.5 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#E8C4C5] opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#F7EEEE]" />
            </span>
            <span>{t(roomMeta.titleAr, roomMeta.titleEn)}</span>
          </button>
        );
      })}

      {/* Top-Start Bar: Prominent Return to Floor Plan + 360° Guidance */}
      <div className="absolute top-4 start-4 z-20 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={onBackToFloorPlan}
          className="inline-flex items-center gap-2 rounded-full border border-[#E8C4C5]/45 bg-[#532E3A]/92 px-4 py-1.5 text-xs font-semibold text-[#F7EEEE] shadow-lg backdrop-blur-md hover:bg-[#C77C82] transition-colors cursor-pointer"
        >
          <BackIcon className="h-3.5 w-3.5" />
          <LayoutGrid className="h-3.5 w-3.5 text-[#E8C4C5]" />
          <span>{t('العودة لمخطط الطابق', 'Back to Floor Plan')}</span>
        </button>

        <span className="pointer-events-none inline-flex items-center gap-2 rounded-full border border-[#E8C4C5]/30 bg-[#21191E]/82 px-3.5 py-1.5 text-xs font-medium text-[#F7EEEE] backdrop-blur-md">
          <Move3d className="h-3.5 w-3.5 text-[#D18B91]" />
          <span>{t('اسحب للتجول 360° (ماوس أو لمس)', 'Drag to Look 360° (Mouse or Touch)')}</span>
        </span>

        <span className="pointer-events-none hidden md:inline-flex items-center gap-1.5 rounded-full border border-[#F7EEEE]/18 bg-[#21191E]/75 px-3.5 py-1.5 text-xs text-[#E8C4C5] backdrop-blur-md">
          <Eye className="h-3.5 w-3.5" />
          <span>{apartmentTitle}</span>
        </span>
      </div>

      {/* Room Switcher Card (Top-End) */}
      <div className="absolute top-4 end-4 z-20 rounded-[8px] border border-[#E8C4C5]/25 bg-[#21191E]/88 backdrop-blur-md p-2.5 shadow-xl space-y-1.5 min-w-[205px]">
        <p className="px-2 text-[10.5px] font-semibold text-[#E8C4C5] flex items-center gap-1.5">
          <Compass className="h-3 w-3 text-[#D18B91]" />
          <span>{t('غرف الجولة الداخلية 360°', '360° Interior Rooms')}</span>
        </p>
        {(Object.values(ROOMS) as RoomConfig[]).map((r) => {
          const isCur = r.id === activeRoom;
          return (
            <button
              key={r.id}
              type="button"
              onClick={() => setActiveRoom(r.id)}
              className={`flex w-full items-center justify-between rounded-[6px] px-3 py-2 text-xs font-medium transition-colors cursor-pointer ${
                isCur
                  ? 'bg-[#C77C82] text-white font-semibold'
                  : 'text-[#F7EEEE]/85 hover:bg-white/10'
              }`}
            >
              <span>{t(r.titleAr, r.titleEn)}</span>
              {isCur && <span className="h-1.5 w-1.5 rounded-full bg-white" />}
            </button>
          );
        })}
      </div>

      {loading && (
        <div className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center bg-[#21191E]/70 backdrop-blur-xs">
          <div className="rounded-full border border-[#E8C4C5]/30 bg-[#30232A] px-5 py-2.5 text-xs font-semibold text-[#F7EEEE]">
            {t(`جاري تحميل جولة ${currentRoom.titleAr}…`, `Loading ${currentRoom.titleEn} 360°…`)}
          </div>
        </div>
      )}
    </div>
  );
};
