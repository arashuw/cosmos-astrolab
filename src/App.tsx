import { useState, useRef, useMemo, useEffect, lazy, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Stars, Html } from '@react-three/drei';
import * as THREE from 'three';
import {
  Sparkles, Compass, X, Send, Bot, Pause, Play,
  Crosshair, FileText, Satellite, Rocket, Layers,
  Zap, AlertTriangle, Radio, Grid, Eye, Lightbulb,
  Lock, Unlock, BookOpen, Clock, Scale, History, Globe2, Orbit,
  Volume2, VolumeX, ScanLine, FastForward, Atom, Telescope, CheckCircle2, Cpu, SlidersHorizontal,
  Navigation, SkipForward
} from 'lucide-react';
import {
  UNIVERSE_DATA,
  COSMIC_THEORIES,
  METEOR_CATALOG,
  TIME_BOOKMARKS,
  type CelestialItem,
  type TheoryEventInfo,
  type ActiveEventType,
  type WavelengthMode,
  type MeteorItem,
  type MeteorRarity
} from './data/cosmosArchive';
import { getInternalLayers } from './data/internalLayers';
import type { TelescopeObservation } from './components/SpaceTelescopeObservatoryModal';
import { spaceAudio } from './utils/spaceAudio';
import { useDeviceProfile } from './hooks/useDeviceProfile';

const ScaleComparatorModal = lazy(() =>
  import('./components/ScaleComparatorModal').then((m) => ({ default: m.ScaleComparatorModal }))
);
const EarthSkyMapModal = lazy(() =>
  import('./components/EarthSkyMapModal').then((m) => ({ default: m.EarthSkyMapModal }))
);
const TheoriesGalleryModal = lazy(() =>
  import('./components/TheoriesGalleryModal').then((m) => ({ default: m.TheoriesGalleryModal }))
);
const SpaceTelescopeObservatoryModal = lazy(() =>
  import('./components/SpaceTelescopeObservatoryModal').then((m) => ({ default: m.SpaceTelescopeObservatoryModal }))
);

interface TourStop {
  body_id: string;
  narration: string;
  scan_core?: boolean;
}

interface ActiveTour {
  title: string;
  stops: TourStop[];
  currentIndex: number;
}

function createGlowSprite(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
  grad.addColorStop(0.25, 'rgba(255, 255, 255, 0.8)');
  grad.addColorStop(0.6, 'rgba(255, 255, 255, 0.2)');
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(canvas);
}

interface PlanetMaps {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
}

function createPlanetMaterialMaps(item: CelestialItem, wavelength: WavelengthMode, isMobile: boolean): PlanetMaps {
  const w = isMobile ? 384 : 768;
  const h = isMobile ? 192 : 384;

  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = w;
  colorCanvas.height = h;
  const ctx = colorCanvas.getContext('2d')!;

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = w;
  bumpCanvas.height = h;
  const bCtx = bumpCanvas.getContext('2d')!;

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = w;
  roughCanvas.height = h;
  const rCtx = roughCanvas.getContext('2d')!;

  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, w, h);
  rCtx.fillStyle = '#c8c8c8';
  rCtx.fillRect(0, 0, w, h);

  if (wavelength === 'infrared') {
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#450a0a');
    grad.addColorStop(0.5, '#ea580c');
    grad.addColorStop(1, '#fef08a');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 65; i++) {
      ctx.fillStyle = 'rgba(254, 240, 138, 0.25)';
      ctx.beginPath();
      ctx.arc(Math.random() * w, Math.random() * h, 4 + Math.random() * 18, 0, Math.PI * 2);
      ctx.fill();
    }
    return {
      map: new THREE.CanvasTexture(colorCanvas),
      bumpMap: new THREE.CanvasTexture(bumpCanvas),
      roughnessMap: new THREE.CanvasTexture(roughCanvas),
    };
  }

  if (wavelength === 'xray') {
    ctx.fillStyle = '#090d16';
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 110; i++) {
      ctx.fillStyle = i % 2 === 0 ? 'rgba(168, 85, 247, 0.45)' : 'rgba(56, 189, 248, 0.5)';
      ctx.beginPath();
      ctx.arc(Math.random() * w, Math.random() * h, 2 + Math.random() * 12, 0, Math.PI * 2);
      ctx.fill();
    }
    return {
      map: new THREE.CanvasTexture(colorCanvas),
      bumpMap: new THREE.CanvasTexture(bumpCanvas),
      roughnessMap: new THREE.CanvasTexture(roughCanvas),
    };
  }

  if (item.id === 'sun' || item.category === 'deep_space' || item.hasDysonSphere) {
    const grad = ctx.createRadialGradient(w / 2, h / 2, 8, w / 2, h / 2, w / 1.8);
    grad.addColorStop(0, '#ffffff');
    grad.addColorStop(0.45, item.color);
    grad.addColorStop(1, '#7c2d12');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    for (let i = 0; i < 240; i++) {
      const rx = Math.random() * w;
      const ry = Math.random() * h;
      const rr = 2 + Math.random() * 10;
      ctx.fillStyle = i % 5 === 0 ? 'rgba(124, 45, 18, 0.38)' : 'rgba(254, 249, 195, 0.28)';
      ctx.beginPath();
      ctx.arc(rx, ry, rr, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (item.id === 'earth' || item.id === 'trappist1e' || item.id === 'kepler22b' || item.id === 'toi700d') {
    const oceanGrad = ctx.createLinearGradient(0, 0, 0, h);
    oceanGrad.addColorStop(0, '#0c4a6e');
    oceanGrad.addColorStop(0.5, item.id === 'kepler22b' ? '#0284c7' : '#0369a1');
    oceanGrad.addColorStop(1, '#0c4a6e');
    ctx.fillStyle = oceanGrad;
    ctx.fillRect(0, 0, w, h);

    rCtx.fillStyle = '#484848';
    rCtx.fillRect(0, 0, w, h);

    if (item.id !== 'kepler22b') {
      for (let i = 0; i < 42; i++) {
        const cx = Math.random() * w;
        const cy = h * 0.16 + Math.random() * (h * 0.68);
        const rad = w * 0.02 + Math.random() * (w * 0.055);

        ctx.fillStyle = item.id === 'trappist1e' ? '#166534' : i % 3 === 0 ? '#a16207' : '#15803d';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();

        bCtx.fillStyle = '#b8b8b8';
        bCtx.beginPath();
        bCtx.arc(cx, cy, rad, 0, Math.PI * 2);
        bCtx.fill();

        rCtx.fillStyle = '#e5e5e5';
        rCtx.beginPath();
        rCtx.arc(cx, cy, rad, 0, Math.PI * 2);
        rCtx.fill();
      }
    }

    ctx.fillStyle = 'rgba(248, 250, 252, 0.9)';
    ctx.fillRect(0, 0, w, h * 0.08);
    ctx.fillRect(0, h * 0.92, w, h * 0.08);

    for (let i = 0; i < 85; i++) {
      const y = h * 0.1 + Math.random() * (h * 0.8);
      const x = Math.random() * w;
      const cw = w * 0.06 + Math.random() * (w * 0.14);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.34)';
      ctx.beginPath();
      ctx.ellipse(x, y, cw, 2.2 + Math.random() * 2, (Math.random() - 0.5) * 0.2, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (['jupiter', 'saturn', 'uranus', 'neptune', 'wasp12b'].includes(item.id)) {
    ctx.fillStyle = item.color;
    ctx.fillRect(0, 0, w, h);

    const bandCount = 26;
    const bandH = h / bandCount;
    for (let b = 0; b < bandCount; b++) {
      const y = b * bandH;
      ctx.fillStyle =
        b % 3 === 0
          ? 'rgba(255, 255, 255, 0.22)'
          : b % 3 === 1
          ? 'rgba(15, 23, 42, 0.24)'
          : 'rgba(251, 191, 36, 0.15)';
      ctx.fillRect(0, y, w, bandH + 1);

      bCtx.fillStyle = b % 2 === 0 ? '#969696' : '#6e6e6e';
      bCtx.fillRect(0, y, w, bandH);

      for (let k = 0; k < 14; k++) {
        const wx = (k / 14) * w + Math.random() * 18;
        ctx.beginPath();
        ctx.ellipse(wx, y, 14, bandH * 0.45, 0, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    if (item.id === 'jupiter') {
      ctx.fillStyle = 'rgba(194, 65, 12, 0.85)';
      ctx.beginPath();
      ctx.ellipse(w * 0.62, h * 0.62, w * 0.055, h * 0.065, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(254, 215, 170, 0.6)';
      ctx.lineWidth = 2;
      ctx.stroke();
    }
  } else if (item.id === 'europa' || item.id === 'enceladus') {
    ctx.fillStyle = item.color;
    ctx.fillRect(0, 0, w, h);
    rCtx.fillStyle = '#606060';
    rCtx.fillRect(0, 0, w, h);

    for (let i = 0; i < 55; i++) {
      const x1 = Math.random() * w;
      const y1 = Math.random() * h;
      const x2 = x1 + (Math.random() - 0.5) * (w * 0.45);
      const y2 = y1 + (Math.random() - 0.5) * (h * 0.45);

      ctx.strokeStyle = item.id === 'europa' ? 'rgba(153, 27, 27, 0.52)' : 'rgba(56, 189, 248, 0.58)';
      ctx.lineWidth = 1.2 + Math.random() * 1.4;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();

      bCtx.strokeStyle = '#383838';
      bCtx.lineWidth = 2;
      bCtx.beginPath();
      bCtx.moveTo(x1, y1);
      bCtx.lineTo(x2, y2);
      bCtx.stroke();
    }
  } else {
    ctx.fillStyle = item.color;
    ctx.fillRect(0, 0, w, h);

    for (let i = 0; i < 180; i++) {
      ctx.fillStyle = i % 2 === 0 ? 'rgba(0, 0, 0, 0.14)' : 'rgba(255, 255, 255, 0.1)';
      ctx.beginPath();
      ctx.arc(Math.random() * w, Math.random() * h, 4 + Math.random() * 18, 0, Math.PI * 2);
      ctx.fill();
    }

    const craterCount = item.id === 'venus' ? 20 : 85;
    for (let i = 0; i < craterCount; i++) {
      const cx = Math.random() * w;
      const cy = Math.random() * h;
      const cr = 2.5 + Math.random() * (w * 0.022);

      ctx.fillStyle = 'rgba(0, 0, 0, 0.28)';
      ctx.beginPath();
      ctx.arc(cx, cy, cr, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
      ctx.lineWidth = 1.2;
      ctx.stroke();

      bCtx.fillStyle = '#303030';
      bCtx.beginPath();
      bCtx.arc(cx, cy, cr * 0.85, 0, Math.PI * 2);
      bCtx.fill();

      bCtx.strokeStyle = '#dcdcdc';
      bCtx.lineWidth = 1.8;
      bCtx.stroke();
    }

    if (item.id === 'mars') {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
      ctx.fillRect(0, 0, w, h * 0.06);
      ctx.fillRect(0, h * 0.94, w, h * 0.06);
    }
  }

  return {
    map: new THREE.CanvasTexture(colorCanvas),
    bumpMap: new THREE.CanvasTexture(bumpCanvas),
    roughnessMap: new THREE.CanvasTexture(roughCanvas),
  };
}

function getEpistemicBadge(item: CelestialItem) {
  if (item.isWormhole || item.hasDysonSphere) {
    return {
      label: 'مدل نظری و مفهومی (Theoretical Concept)',
      colorClass: 'bg-purple-500/15 border-purple-400/40 text-purple-300',
      icon: Sparkles
    };
  }
  if (item.category === 'exoplanet') {
    return {
      label: 'داده تلسکوپی + بازسازی هنری',
      colorClass: 'bg-sky-500/15 border-sky-400/40 text-sky-300',
      icon: Telescope
    };
  }
  return {
    label: 'داده رصدی واقعی (Observational)',
    colorClass: 'bg-emerald-500/15 border-emerald-400/40 text-emerald-300',
    icon: CheckCircle2
  };
}

function getTheoryAccuracyBadge(id: ActiveEventType) {
  if (['multiverse', 'vacuum', 'bigbounce'].includes(id)) {
    return {
      label: 'مدل فیزیک نظری',
      colorClass: 'bg-purple-500/15 border-purple-400/40 text-purple-300'
    };
  }
  return {
    label: 'شبیه‌سازی علمی',
    colorClass: 'bg-cyan-500/15 border-cyan-400/40 text-cyan-300'
  };
}

function MilkyWayIntroGalaxy({ active, isMobile }: { active: boolean; isMobile: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const sprite = useMemo(() => createGlowSprite(), []);

  useEffect(() => () => sprite.dispose(), [sprite]);

  const { positions, colors } = useMemo(() => {
    const count = isMobile ? 3500 : 8000;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const coreColor = new THREE.Color('#fef08a');
    const midColor = new THREE.Color('#38bdf8');
    const outerColor = new THREE.Color('#c084fc');
    const arms = 4;

    for (let i = 0; i < count; i++) {
      const r = Math.pow(Math.random(), 1.5) * 95;
      const spinAngle = r * 0.085;
      const armAngle = ((i % arms) / arms) * Math.PI * 2;
      const spread = (Math.random() - 0.5) * (2.5 + r * 0.14);

      positions[i * 3] = Math.cos(armAngle + spinAngle) * r + spread;
      positions[i * 3 + 1] = (Math.random() - 0.5) * Math.max(0.8, 7 - r * 0.06);
      positions[i * 3 + 2] = Math.sin(armAngle + spinAngle) * r + spread;

      const ratio = Math.min(1, r / 85);
      const mixed = ratio < 0.4
        ? coreColor.clone().lerp(midColor, ratio / 0.4)
        : midColor.clone().lerp(outerColor, (ratio - 0.4) / 0.6);

      colors[i * 3] = mixed.r;
      colors[i * 3 + 1] = mixed.g;
      colors[i * 3 + 2] = mixed.b;
    }
    return { positions, colors };
  }, [isMobile]);

  useFrame((_, delta) => {
    if (!active || !groupRef.current) return;
    groupRef.current.rotation.y += delta * 0.16;
  });

  if (!active) return null;

  return (
    <group ref={groupRef} position={[160, 85, -160]} rotation={[0.55, 0.25, -0.35]}>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
          <bufferAttribute attach="attributes-color" args={[colors, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={1.6}
          map={sprite}
          vertexColors
          transparent
          opacity={0.92}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
      <mesh>
        <sphereGeometry args={[7, 24, 24]} />
        <meshBasicMaterial color="#fef9c3" />
      </mesh>
      <sprite scale={[38, 38, 1]}>
        <spriteMaterial map={sprite} color="#fbbf24" transparent opacity={0.75} blending={THREE.AdditiveBlending} />
      </sprite>
    </group>
  );
}

function HyperspaceWarpStreaks({ active, isMobile }: { active: boolean; isMobile: boolean }) {
  const pointsRef = useRef<THREE.Points>(null);
  const sprite = useMemo(() => createGlowSprite(), []);

  useEffect(() => () => sprite.dispose(), [sprite]);

  const positions = useMemo(() => {
    const count = isMobile ? 1200 : 2800;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 480;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 320;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 480;
    }
    return arr;
  }, [isMobile]);

  useFrame((_, delta) => {
    if (!active || !pointsRef.current) return;
    pointsRef.current.rotation.z += delta * 0.35;
  });

  if (!active) return null;

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={1.45}
        map={sprite}
        color="#7dd3fc"
        transparent
        opacity={0.85}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

function SpacetimeGrid({ visible, isMobile }: { visible: boolean; isMobile: boolean }) {
  const geometry = useMemo(() => {
    const segs = isMobile ? 36 : 64;
    const geo = new THREE.PlaneGeometry(110, 110, segs, segs);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const dist = Math.sqrt(x * x + y * y);
      const gravityWell = -9.5 / (1 + Math.pow(dist / 6.5, 2));
      pos.setZ(i, gravityWell);
    }
    geo.computeVertexNormals();
    return geo;
  }, [isMobile]);

  useEffect(() => () => geometry.dispose(), [geometry]);

  if (!visible) return null;

  return (
    <mesh geometry={geometry} rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.5, 0]}>
      <meshBasicMaterial color="#06b6d4" wireframe transparent opacity={0.22} />
    </mesh>
  );
}

function RandomComet({
  triggerKey,
  isEntering,
  onCometPass
}: {
  triggerKey: number;
  isEntering: boolean;
  onCometPass: (meteor: MeteorItem) => void;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const progress = useRef(0);
  const active = useRef(false);
  const [currentMeteor, setCurrentMeteor] = useState<MeteorItem>(METEOR_CATALOG[0]);
  const startVec = useRef(new THREE.Vector3(-70, 22, -45));
  const endVec = useRef(new THREE.Vector3(75, -18, 50));
  const sprite = useMemo(() => createGlowSprite(), []);

  useEffect(() => () => sprite.dispose(), [sprite]);

  const pickWeightedMeteor = (): MeteorItem => {
    const roll = Math.random();
    let pool: MeteorItem[];
    if (roll < 0.12) {
      pool = METEOR_CATALOG.filter((m) => m.rarity === 'legendary');
    } else if (roll < 0.38) {
      pool = METEOR_CATALOG.filter((m) => m.rarity === 'rare');
    } else {
      pool = METEOR_CATALOG.filter((m) => m.rarity === 'common');
    }
    return pool[Math.floor(Math.random() * pool.length)] || METEOR_CATALOG[0];
  };

  const launchComet = () => {
    const chosen = pickWeightedMeteor();
    setCurrentMeteor(chosen);
    const angle = Math.random() * Math.PI * 2;
    const dist = 78;
    startVec.current.set(Math.cos(angle) * dist, (Math.random() - 0.5) * 35, Math.sin(angle) * dist);
    endVec.current.set(-Math.cos(angle) * dist, (Math.random() - 0.5) * 35, -Math.sin(angle) * dist);
    progress.current = 0;
    active.current = true;
    onCometPass(chosen);
    return chosen;
  };

  useEffect(() => {
    if (triggerKey > 0) launchComet();
  }, [triggerKey]);

  useEffect(() => {
    if (isEntering) return;

    let timeoutId: ReturnType<typeof setTimeout>;
    const scheduleNextComet = (lastRarity: MeteorRarity = 'common') => {
      const baseDelay =
        lastRarity === 'legendary' ? 40000 : lastRarity === 'rare' ? 35000 : 30000;
      const jitter = Math.floor(Math.random() * 5000);

      timeoutId = setTimeout(() => {
        if (!active.current) {
          const spawned = launchComet();
          scheduleNextComet(spawned.rarity);
        } else {
          scheduleNextComet(lastRarity);
        }
      }, baseDelay + jitter);
    };

    scheduleNextComet('common');
    return () => clearTimeout(timeoutId);
  }, [isEntering]);

  useFrame((_, delta) => {
    if (!active.current || !groupRef.current) return;
    const speedMult = currentMeteor.rarity === 'legendary' ? 0.34 : 0.25;
    progress.current += delta * speedMult;
    if (progress.current >= 1) {
      active.current = false;
      groupRef.current.visible = false;
      return;
    }
    groupRef.current.visible = true;
    const currentPos = new THREE.Vector3().lerpVectors(startVec.current, endVec.current, progress.current);
    groupRef.current.position.copy(currentPos);
    groupRef.current.lookAt(endVec.current);
  });

  const isLegendary = currentMeteor.rarity === 'legendary';

  return (
    <group ref={groupRef} visible={false}>
      <mesh>
        <sphereGeometry args={[isLegendary ? 0.55 : 0.36, 12, 12]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
      <sprite scale={[isLegendary ? 5.2 : 3.2, isLegendary ? 5.2 : 3.2, 1]}>
        <spriteMaterial map={sprite} color={currentMeteor.color} transparent opacity={0.95} blending={THREE.AdditiveBlending} />
      </sprite>
      <mesh position={[0, 0, isLegendary ? -7 : -4.5]} rotation={[Math.PI / 2, 0, 0]}>
        <coneGeometry args={[isLegendary ? 0.85 : 0.55, isLegendary ? 14 : 9, 12, 1, true]} />
        <meshBasicMaterial color={currentMeteor.color} transparent opacity={0.48} side={THREE.DoubleSide} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
    </group>
  );
}

function TimeBookmarkVisualFX({
  eventYear,
  positionsRef
}: {
  eventYear: number | null;
  positionsRef: React.MutableRefObject<Record<string, THREE.Vector3>>;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const animObjRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const lineRef = useRef<THREE.Line>(null);
  const timerRef = useRef(0);
  const sprite = useMemo(() => createGlowSprite(), []);

  useEffect(() => () => sprite.dispose(), [sprite]);

  useEffect(() => {
    timerRef.current = 0;
  }, [eventYear]);

  useFrame((_, delta) => {
    if (!eventYear || !groupRef.current) return;
    timerRef.current += delta;

    const earthPos = positionsRef.current['earth'] || new THREE.Vector3(0, 0, 0);
    const jupiterPos = positionsRef.current['jupiter'] || new THREE.Vector3(0, 0, 0);
    const saturnPos = positionsRef.current['saturn'] || new THREE.Vector3(0, 0, 0);
    const marsPos = positionsRef.current['mars'] || new THREE.Vector3(0, 0, 0);
    const titanPos = positionsRef.current['titan'] || saturnPos;

    if (Math.abs(eventYear - 1910.38) < 0.1 || Math.abs(eventYear - 2061.57) < 0.1) {
      const t = (timerRef.current * 0.35) % 1;
      const start = new THREE.Vector3(-28, 6, -24);
      const end = new THREE.Vector3(24, -4, 22);
      if (animObjRef.current) {
        const pos = new THREE.Vector3().lerpVectors(start, end, t);
        animObjRef.current.position.copy(pos);
        animObjRef.current.lookAt(end);
      }
    }

    if (Math.abs(eventYear - 1969.55) < 0.1) {
      const t = (timerRef.current * 0.5) % 1;
      if (animObjRef.current) {
        animObjRef.current.position.set(
          earthPos.x + Math.cos(t * Math.PI * 2) * (1.2 + t * 1.4),
          earthPos.y + t * 1.1,
          earthPos.z + Math.sin(t * Math.PI * 2) * (1.2 + t * 1.4)
        );
      }
      if (ringRef.current) {
        ringRef.current.position.copy(earthPos);
        const s = 1 + (timerRef.current % 2) * 1.8;
        ringRef.current.scale.set(s, s, 1);
      }
    }

    if (Math.abs(eventYear - 1977.68) < 0.1 && lineRef.current) {
      const pts = [
        positionsRef.current['earth'] || new THREE.Vector3(),
        positionsRef.current['jupiter'] || new THREE.Vector3(),
        positionsRef.current['saturn'] || new THREE.Vector3(),
        positionsRef.current['uranus'] || new THREE.Vector3(),
        positionsRef.current['neptune'] || new THREE.Vector3()
      ];
      lineRef.current.geometry.setFromPoints(pts);
    }

    if (Math.abs(eventYear - 1994.54) < 0.1) {
      const cycle = timerRef.current % 3.2;
      if (animObjRef.current) {
        const offset = Math.max(0, 12 - cycle * 4.5);
        animObjRef.current.position.set(jupiterPos.x + offset, jupiterPos.y + offset * 0.4, jupiterPos.z + offset * 0.6);
      }
      if (ringRef.current) {
        ringRef.current.position.set(jupiterPos.x + 1.8, jupiterPos.y + 0.5, jupiterPos.z + 1.2);
        const impactWave = cycle > 2.4 ? (cycle - 2.4) * 6 : 0.01;
        ringRef.current.scale.set(impactWave, impactWave, 1);
      }
    }

    if (
      Math.abs(eventYear - 2004.5) < 0.1 ||
      Math.abs(eventYear - 2012.6) < 0.1 ||
      Math.abs(eventYear - 2034.5) < 0.1
    ) {
      const targetPos =
        Math.abs(eventYear - 2004.5) < 0.1
          ? saturnPos
          : Math.abs(eventYear - 2012.6) < 0.1
          ? marsPos
          : titanPos;

      if (animObjRef.current) {
        const angle = timerRef.current * 2.5;
        animObjRef.current.position.set(
          targetPos.x + Math.cos(angle) * 2.4,
          targetPos.y + Math.sin(angle * 1.5) * 0.6,
          targetPos.z + Math.sin(angle) * 2.4
        );
      }
      if (ringRef.current) {
        ringRef.current.position.copy(targetPos);
        const pulse = 1.6 + Math.sin(timerRef.current * 4) * 0.35;
        ringRef.current.scale.set(pulse, pulse, 1);
      }
    }

    if (Math.abs(eventYear - 2020.97) < 0.1 && lineRef.current) {
      lineRef.current.geometry.setFromPoints([earthPos, jupiterPos, saturnPos]);
    }

    if (Math.abs(eventYear - 2029.28) < 0.1) {
      const t = (timerRef.current * 0.45) % 1;
      if (animObjRef.current) {
        animObjRef.current.position.set(
          earthPos.x - 10 + t * 20,
          earthPos.y + 1.5 - t * 3,
          earthPos.z + 1.35
        );
      }
      if (ringRef.current) {
        ringRef.current.position.copy(earthPos);
        const warn = 1.4 + Math.abs(Math.sin(timerRef.current * 6)) * 0.8;
        ringRef.current.scale.set(warn, warn, 1);
      }
    }
  });

  if (!eventYear) return null;

  const isHalley = Math.abs(eventYear - 1910.38) < 0.1 || Math.abs(eventYear - 2061.57) < 0.1;
  const isApollo = Math.abs(eventYear - 1969.55) < 0.1;
  const isVoyager = Math.abs(eventYear - 1977.68) < 0.1;
  const isShoemaker = Math.abs(eventYear - 1994.54) < 0.1;
  const isProbe =
    Math.abs(eventYear - 2004.5) < 0.1 ||
    Math.abs(eventYear - 2012.6) < 0.1 ||
    Math.abs(eventYear - 2034.5) < 0.1;
  const isConjunction = Math.abs(eventYear - 2020.97) < 0.1;
  const isApophis = Math.abs(eventYear - 2029.28) < 0.1;

  return (
    <group ref={groupRef}>
      {isHalley && (
        <group ref={animObjRef}>
          <mesh>
            <sphereGeometry args={[0.35, 12, 12]} />
            <meshBasicMaterial color="#ffffff" />
          </mesh>
          <sprite scale={[3.8, 3.8, 1]}>
            <spriteMaterial map={sprite} color="#22d3ee" transparent opacity={0.95} blending={THREE.AdditiveBlending} />
          </sprite>
          <mesh position={[0, 0, -5.5]} rotation={[Math.PI / 2, 0, 0]}>
            <coneGeometry args={[0.7, 11, 12, 1, true]} />
            <meshBasicMaterial color="#38bdf8" transparent opacity={0.5} side={THREE.DoubleSide} blending={THREE.AdditiveBlending} depthWrite={false} />
          </mesh>
        </group>
      )}

      {(isApollo || isProbe) && (
        <>
          <group ref={animObjRef}>
            <mesh>
              <octahedronGeometry args={[0.25, 0]} />
              <meshBasicMaterial color="#fbbf24" />
            </mesh>
            <sprite scale={[1.8, 1.8, 1]}>
              <spriteMaterial map={sprite} color="#34d399" transparent opacity={0.9} blending={THREE.AdditiveBlending} />
            </sprite>
          </group>
          <mesh ref={ringRef} rotation={[Math.PI / 2, 0, 0]}>
            <ringGeometry args={[0.9, 1.05, 48]} />
            <meshBasicMaterial color="#34d399" transparent opacity={0.65} side={THREE.DoubleSide} />
          </mesh>
        </>
      )}

      {isShoemaker && (
        <>
          <group ref={animObjRef}>
            {[0, 0.9, 1.8, 2.7].map((d, idx) => (
              <mesh key={idx} position={[d, d * 0.4, d * 0.6]}>
                <sphereGeometry args={[0.22, 10, 10]} />
                <meshBasicMaterial color="#fb923c" />
              </mesh>
            ))}
          </group>
          <mesh ref={ringRef}>
            <ringGeometry args={[0.7, 1.1, 36]} />
            <meshBasicMaterial color="#f97316" transparent opacity={0.85} side={THREE.DoubleSide} blending={THREE.AdditiveBlending} />
          </mesh>
        </>
      )}

      {(isVoyager || isConjunction) && (
        <line ref={lineRef as any}>
          <bufferGeometry />
          <lineBasicMaterial color={isVoyager ? '#10b981' : '#fbbf24'} linewidth={2} />
        </line>
      )}

      {isApophis && (
        <>
          <group ref={animObjRef}>
            <mesh>
              <dodecahedronGeometry args={[0.28, 0]} />
              <meshBasicMaterial color="#f43f5e" />
            </mesh>
            <sprite scale={[2.4, 2.4, 1]}>
              <spriteMaterial map={sprite} color="#fb7185" transparent opacity={0.9} blending={THREE.AdditiveBlending} />
            </sprite>
          </group>
          <mesh ref={ringRef} rotation={[Math.PI / 2, 0, 0]}>
            <ringGeometry args={[0.95, 1.08, 48]} />
            <meshBasicMaterial color="#f43f5e" transparent opacity={0.7} side={THREE.DoubleSide} />
          </mesh>
        </>
      )}
    </group>
  );
}

function CosmicEventSimulation({ activeEvent, simParticles }: { activeEvent: ActiveEventType; simParticles: number }) {
  const particlesRef = useRef<THREE.Points>(null);
  const shockwaveRef = useRef<THREE.Mesh>(null);
  const diskRef = useRef<THREE.Mesh>(null);
  const pulsarRef = useRef<THREE.Group>(null);
  const binaryGroupRef = useRef<THREE.Group>(null);
  const bh1Ref = useRef<THREE.Mesh>(null);
  const bh2Ref = useRef<THREE.Mesh>(null);
  const hawkingBhRef = useRef<THREE.Mesh>(null);
  const timerRef = useRef(0);
  const sprite = useMemo(() => createGlowSprite(), []);

  useEffect(() => () => sprite.dispose(), [sprite]);

  const { positions, velocities, colors } = useMemo(() => {
    const count = simParticles;
    const positions = new Float32Array(count * 3);
    const velocities = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const speed = 0.4 + Math.random() * 2.2;

      velocities[i * 3] = Math.sin(phi) * Math.cos(theta) * speed;
      velocities[i * 3 + 1] = Math.sin(phi) * Math.sin(theta) * speed;
      velocities[i * 3 + 2] = Math.cos(phi) * speed;

      const c = new THREE.Color().setHSL(0.05 + Math.random() * 0.15, 0.95, 0.6);
      if (i % 3 === 0) c.set('#38bdf8');
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }
    return { positions, velocities, colors };
  }, [simParticles]);

  const bubbleUniverses = useMemo(() => {
    const palette = ['#38bdf8', '#a855f7', '#34d399', '#f59e0b', '#f43f5e', '#818cf8', '#22d3ee'];
    return Array.from({ length: 16 }, (_, i) => ({
      pos: [
        (Math.random() - 0.5) * 48,
        (Math.random() - 0.5) * 28,
        (Math.random() - 0.5) * 48
      ] as [number, number, number],
      radius: 1.8 + Math.random() * 3.8,
      color: palette[i % palette.length]
    }));
  }, []);

  useEffect(() => {
    timerRef.current = 0;
    if (particlesRef.current) {
      const posAttr = particlesRef.current.geometry.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < posAttr.count; i++) posAttr.setXYZ(i, 0, 0, 0);
      posAttr.needsUpdate = true;
    }
  }, [activeEvent]);

  useFrame((_, delta) => {
    if (activeEvent === 'none') return;
    timerRef.current += delta;

    if (activeEvent === 'blackhole' || activeEvent === 'quasar') {
      if (diskRef.current) diskRef.current.rotation.z += delta * 1.2;
      return;
    }

    if (activeEvent === 'pulsar') {
      if (pulsarRef.current) pulsarRef.current.rotation.y += delta * 9.5;
      return;
    }

    if (activeEvent === 'vacuum') {
      if (shockwaveRef.current) {
        const s = 1 + ((timerRef.current * 4) % 28);
        shockwaveRef.current.scale.set(s, s, s);
      }
      return;
    }

    if (activeEvent === 'gravwaves') {
      if (binaryGroupRef.current) {
        binaryGroupRef.current.rotation.y += delta * 3.2;
      }
      const sep = Math.max(2.2, 6.5 - (timerRef.current % 6) * 0.75);
      if (bh1Ref.current) bh1Ref.current.position.set(sep, 0, 0);
      if (bh2Ref.current) bh2Ref.current.position.set(-sep, 0, 0);
      if (shockwaveRef.current) {
        const waveScale = 1 + ((timerRef.current * 8) % 34);
        shockwaveRef.current.scale.set(waveScale, waveScale, 1);
      }
      return;
    }

    if (activeEvent === 'bigbounce') {
      if (particlesRef.current) {
        const posAttr = particlesRef.current.geometry.attributes.position as THREE.BufferAttribute;
        const bounceFactor = 1.5 + Math.abs(Math.sin(timerRef.current * 0.85)) * 22;
        for (let i = 0; i < posAttr.count; i++) {
          posAttr.setXYZ(
            i,
            velocities[i * 3] * bounceFactor,
            velocities[i * 3 + 1] * bounceFactor,
            velocities[i * 3 + 2] * bounceFactor
          );
        }
        posAttr.needsUpdate = true;
      }
      return;
    }

    if (activeEvent === 'hawking') {
      const evapCycle = (timerRef.current % 10) / 10;
      const scale = Math.max(0.35, 1.4 - evapCycle * 1.05);
      if (hawkingBhRef.current) hawkingBhRef.current.scale.set(scale, scale, scale);
      if (particlesRef.current) {
        const posAttr = particlesRef.current.geometry.attributes.position as THREE.BufferAttribute;
        for (let i = 0; i < posAttr.count; i++) {
          const t = (timerRef.current * 3.5 + (i % 20) * 0.3) % 8;
          posAttr.setXYZ(
            i,
            velocities[i * 3] * (2.5 + t * 3.2),
            velocities[i * 3 + 1] * (2.5 + t * 3.2),
            velocities[i * 3 + 2] * (2.5 + t * 3.2)
          );
        }
        posAttr.needsUpdate = true;
      }
      return;
    }

    if (particlesRef.current) {
      const posAttr = particlesRef.current.geometry.attributes.position as THREE.BufferAttribute;
      const expansion = activeEvent === 'bigbang' ? 18 : 11;
      for (let i = 0; i < posAttr.count; i++) {
        posAttr.setXYZ(
          i,
          velocities[i * 3] * timerRef.current * expansion,
          velocities[i * 3 + 1] * timerRef.current * expansion,
          velocities[i * 3 + 2] * timerRef.current * expansion
        );
      }
      posAttr.needsUpdate = true;
    }

    if (shockwaveRef.current) {
      const s = 1 + timerRef.current * 24;
      shockwaveRef.current.scale.set(s, s, s);
      const mat = shockwaveRef.current.material as THREE.MeshBasicMaterial;
      mat.opacity = Math.max(0, 0.85 - timerRef.current * 0.25);
    }
  });

  if (activeEvent === 'none') return null;

  if (activeEvent === 'multiverse') {
    return (
      <group>
        {bubbleUniverses.map((b, idx) => (
          <group key={idx} position={b.pos}>
            <mesh>
              <sphereGeometry args={[b.radius, 24, 24]} />
              <meshBasicMaterial color={b.color} transparent opacity={0.28} />
            </mesh>
            <mesh scale={1.03}>
              <sphereGeometry args={[b.radius, 16, 16]} />
              <meshBasicMaterial color={b.color} wireframe transparent opacity={0.45} />
            </mesh>
            <mesh>
              <sphereGeometry args={[b.radius * 0.22, 12, 12]} />
              <meshBasicMaterial color="#ffffff" />
            </mesh>
          </group>
        ))}
      </group>
    );
  }

  if (activeEvent === 'gravwaves') {
    return (
      <group position={[0, 2, 0]}>
        <group ref={binaryGroupRef}>
          <mesh ref={bh1Ref} position={[5, 0, 0]}>
            <sphereGeometry args={[2.1, 24, 24]} />
            <meshBasicMaterial color="#000000" />
          </mesh>
          <mesh ref={bh2Ref} position={[-5, 0, 0]}>
            <sphereGeometry args={[2.1, 24, 24]} />
            <meshBasicMaterial color="#000000" />
          </mesh>
        </group>

        {[1, 2, 3, 4].map((ringIdx) => (
          <mesh key={ringIdx} rotation={[Math.PI / 2, 0, 0]} scale={ringIdx * 6}>
            <ringGeometry args={[0.96, 1.0, 64]} />
            <meshBasicMaterial color="#38bdf8" transparent opacity={0.45 / ringIdx} side={THREE.DoubleSide} blending={THREE.AdditiveBlending} />
          </mesh>
        ))}

        <mesh ref={shockwaveRef} rotation={[Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.95, 1.05, 64]} />
          <meshBasicMaterial color="#7dd3fc" transparent opacity={0.75} side={THREE.DoubleSide} blending={THREE.AdditiveBlending} />
        </mesh>
      </group>
    );
  }

  if (activeEvent === 'hawking') {
    return (
      <group position={[0, 2, 0]}>
        <group ref={hawkingBhRef}>
          <mesh>
            <sphereGeometry args={[3.4, 32, 32]} />
            <meshBasicMaterial color="#000000" />
          </mesh>
          <mesh scale={1.08}>
            <sphereGeometry args={[3.4, 24, 24]} />
            <meshBasicMaterial color="#38bdf8" transparent opacity={0.45} side={THREE.BackSide} blending={THREE.AdditiveBlending} />
          </mesh>
        </group>
        <points ref={particlesRef}>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[positions, 3]} />
            <bufferAttribute attach="attributes-color" args={[colors, 3]} />
          </bufferGeometry>
          <pointsMaterial size={0.32} map={sprite} vertexColors transparent opacity={0.9} depthWrite={false} blending={THREE.AdditiveBlending} />
        </points>
      </group>
    );
  }

  if (activeEvent === 'blackhole' || activeEvent === 'quasar') {
    return (
      <group position={[0, 4, 0]}>
        <mesh>
          <sphereGeometry args={[4.0, 48, 48]} />
          <meshBasicMaterial color="#000000" />
        </mesh>
        <mesh scale={1.06}>
          <sphereGeometry args={[4.0, 24, 24]} />
          <meshBasicMaterial color={activeEvent === 'quasar' ? '#38bdf8' : '#fb923c'} transparent opacity={0.5} side={THREE.BackSide} blending={THREE.AdditiveBlending} />
        </mesh>
        <mesh ref={diskRef} rotation={[Math.PI / 2.3, 0.15, 0]}>
          <ringGeometry args={[4.4, 14.5, 96]} />
          <meshBasicMaterial color={activeEvent === 'quasar' ? '#818cf8' : '#f97316'} transparent opacity={0.88} side={THREE.DoubleSide} blending={THREE.AdditiveBlending} />
        </mesh>
        <mesh rotation={[0, 0.15, 0]}>
          <ringGeometry args={[4.2, 9.5, 96]} />
          <meshBasicMaterial color="#fdba74" transparent opacity={0.45} side={THREE.DoubleSide} blending={THREE.AdditiveBlending} />
        </mesh>
        {activeEvent === 'quasar' && (
          <>
            <mesh position={[0, 22, 0]}>
              <cylinderGeometry args={[0.3, 1.8, 42, 24, 1, true]} />
              <meshBasicMaterial color="#38bdf8" transparent opacity={0.55} side={THREE.DoubleSide} blending={THREE.AdditiveBlending} depthWrite={false} />
            </mesh>
            <mesh position={[0, -22, 0]} rotation={[Math.PI, 0, 0]}>
              <cylinderGeometry args={[0.3, 1.8, 42, 24, 1, true]} />
              <meshBasicMaterial color="#38bdf8" transparent opacity={0.55} side={THREE.DoubleSide} blending={THREE.AdditiveBlending} depthWrite={false} />
            </mesh>
          </>
        )}
      </group>
    );
  }

  if (activeEvent === 'pulsar') {
    return (
      <group position={[0, 3, 0]}>
        <group ref={pulsarRef} rotation={[0.45, 0, 0.35]}>
          <mesh>
            <sphereGeometry args={[1.6, 24, 24]} />
            <meshBasicMaterial color="#e0f2fe" />
          </mesh>
          <mesh position={[0, 16, 0]}>
            <coneGeometry args={[3.5, 32, 24, 1, true]} />
            <meshBasicMaterial color="#38bdf8" transparent opacity={0.45} side={THREE.DoubleSide} blending={THREE.AdditiveBlending} depthWrite={false} />
          </mesh>
          <mesh position={[0, -16, 0]} rotation={[Math.PI, 0, 0]}>
            <coneGeometry args={[3.5, 32, 24, 1, true]} />
            <meshBasicMaterial color="#38bdf8" transparent opacity={0.45} side={THREE.DoubleSide} blending={THREE.AdditiveBlending} depthWrite={false} />
          </mesh>
        </group>
      </group>
    );
  }

  if (activeEvent === 'vacuum') {
    return (
      <group position={[0, 0, 0]}>
        <mesh ref={shockwaveRef}>
          <sphereGeometry args={[1, 48, 48]} />
          <meshBasicMaterial color="#a855f7" wireframe transparent opacity={0.65} blending={THREE.AdditiveBlending} />
        </mesh>
      </group>
    );
  }

  return (
    <group position={[0, 0, 0]}>
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
          <bufferAttribute attach="attributes-color" args={[colors, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={activeEvent === 'bigbang' || activeEvent === 'bigbounce' ? 0.45 : 0.35}
          map={sprite}
          vertexColors
          transparent
          opacity={0.95}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
      <mesh ref={shockwaveRef} rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.9, 1.15, 48]} />
        <meshBasicMaterial
          color={activeEvent === 'bigbang' || activeEvent === 'bigbounce' ? '#fef08a' : '#38bdf8'}
          transparent
          opacity={0.85}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  );
}

function AsteroidBelt({ isMobile }: { isMobile: boolean }) {
  const pointsRef = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const count = isMobile ? 600 : 1400;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const dist = 18.8 + Math.random() * 1.8;
      arr[i * 3] = Math.cos(angle) * dist;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 0.6;
      arr[i * 3 + 2] = Math.sin(angle) * dist;
    }
    return arr;
  }, [isMobile]);

  useFrame((_, delta) => {
    if (pointsRef.current) pointsRef.current.rotation.y += delta * 0.02;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.08} color="#94a3b8" transparent opacity={0.55} />
    </points>
  );
}

function DeepSpaceGalaxy({ item, isSelected, wavelength, galaxyParticles, onSelect, positionsRef }: {
  item: CelestialItem;
  isSelected: boolean;
  wavelength: WavelengthMode;
  galaxyParticles: number;
  onSelect: (i: CelestialItem) => void;
  positionsRef: React.MutableRefObject<Record<string, THREE.Vector3>>;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  const pos = item.position || [0, 0, 0];
  const sprite = useMemo(() => createGlowSprite(), []);

  useEffect(() => () => sprite.dispose(), [sprite]);

  const { positions, colors } = useMemo(() => {
    const count = galaxyParticles;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const insideColor = new THREE.Color(wavelength === 'infrared' ? '#fef08a' : wavelength === 'xray' ? '#38bdf8' : (item.coreColor || '#fef08a'));
    const outsideColor = new THREE.Color(wavelength === 'infrared' ? '#dc2626' : wavelength === 'xray' ? '#c084fc' : item.color);
    const branches = 4;

    for (let i = 0; i < count; i++) {
      const r = Math.pow(Math.random(), 1.6) * item.radius * 1.6;
      const spinAngle = r * 1.15;
      const branchAngle = ((i % branches) / branches) * Math.PI * 2;
      const spread = (Math.random() - 0.5) * Math.pow(r / item.radius, 0.7) * 1.1;

      positions[i * 3] = Math.cos(branchAngle + spinAngle) * r + spread;
      positions[i * 3 + 1] = (Math.random() - 0.5) * (0.5 / (r * 0.3 + 1));
      positions[i * 3 + 2] = Math.sin(branchAngle + spinAngle) * r + spread;

      const mixedColor = insideColor.clone().lerp(outsideColor, Math.min(1, r / (item.radius * 1.2)));
      colors[i * 3] = mixedColor.r;
      colors[i * 3 + 1] = mixedColor.g;
      colors[i * 3 + 2] = mixedColor.b;
    }
    return { positions, colors };
  }, [item, wavelength, galaxyParticles]);

  useFrame((_, delta) => {
    positionsRef.current[item.id] = new THREE.Vector3(...pos);
    if (groupRef.current) groupRef.current.rotation.y += delta * 0.08;
  });

  return (
    <group position={pos} rotation={[0.55, 0.15, -0.25]}>
      <group ref={groupRef}>
        <points>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[positions, 3]} />
            <bufferAttribute attach="attributes-color" args={[colors, 3]} />
          </bufferGeometry>
          <pointsMaterial size={0.26} map={sprite} vertexColors transparent opacity={0.95} depthWrite={false} blending={THREE.AdditiveBlending} />
        </points>
        <mesh>
          <sphereGeometry args={[item.radius * 0.15, 24, 24]} />
          <meshBasicMaterial color="#ffffff" />
        </mesh>
      </group>

      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        onClick={(e) => { e.stopPropagation(); onSelect(item); }}
        onPointerOver={(e) => { e.stopPropagation(); document.body.style.cursor = 'pointer'; setHovered(true); }}
        onPointerOut={() => { document.body.style.cursor = 'auto'; setHovered(false); }}
      >
        <circleGeometry args={[item.radius * 1.5, 24]} />
        <meshBasicMaterial transparent opacity={0} side={THREE.DoubleSide} />
      </mesh>

      {(hovered || isSelected) && (
        <Html position={[0, item.radius * 0.5, 0]} center distanceFactor={35}>
          <button
            onClick={() => onSelect(item)}
            className="sci-fi-cut px-3.5 py-1.5 text-xs bg-purple-950/90 border border-purple-400 text-white shadow-[0_0_20px_rgba(168,85,247,0.8)] cursor-pointer whitespace-nowrap flex items-center gap-2"
            dir="rtl"
          >
            <span className="w-2 h-2 rounded-full bg-purple-400 animate-ping" />
            <span className="font-bold">{item.name}</span>
          </button>
        </Html>
      )}
    </group>
  );
}

function CelestialNode({
  item, index, isSelected, coreCutaway, wavelength, isMobile, sphereSegments, simYearRef, onSelect, positionsRef
}: {
  item: CelestialItem;
  index: number;
  isSelected: boolean;
  coreCutaway: boolean;
  wavelength: WavelengthMode;
  isMobile: boolean;
  sphereSegments: number;
  simYearRef: React.MutableRefObject<number>;
  onSelect: (b: CelestialItem) => void;
  positionsRef: React.MutableRefObject<Record<string, THREE.Vector3>>;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const meshRef = useRef<THREE.Mesh>(null);
  const reticleRef = useRef<THREE.Mesh>(null);
  const dysonRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  const maps = useMemo(() => createPlanetMaterialMaps(item, wavelength, isMobile), [item, wavelength, isMobile]);
  useEffect(() => () => {
    maps.map.dispose();
    maps.bumpMap.dispose();
    maps.roughnessMap.dispose();
  }, [maps]);

  const layers = useMemo(() => getInternalLayers(item), [item]);
  const isCutawayActive = isSelected && coreCutaway && item.id !== 'voyager1' && !item.isWormhole;

  useFrame((_, delta) => {
    let x = 0, y = 0, z = 0;

    if (item.category === 'moon' && item.parentId) {
      const parentPos = positionsRef.current[item.parentId] || new THREE.Vector3(0, 0, 0);
      const period = item.orbitalPeriodYears || 0.02;
      const angle = (item.initialPhase || index) + ((simYearRef.current - 2026.9) / period) * Math.PI * 2;
      x = parentPos.x + Math.cos(angle) * item.distance;
      y = parentPos.y + Math.sin(angle * 0.5) * 0.15;
      z = parentPos.z + Math.sin(angle) * item.distance;

      if (ringRef.current) {
        ringRef.current.position.set(parentPos.x, parentPos.y, parentPos.z);
      }
    } else if (item.position) {
      [x, y, z] = item.position;
    } else if (item.distance > 0) {
      const period = item.orbitalPeriodYears || (1 / Math.max(0.01, item.speed));
      const angle = (item.initialPhase || index * 1.45) + ((simYearRef.current - 2026.9) / period) * Math.PI * 2;
      x = Math.cos(angle) * item.distance;
      z = Math.sin(angle) * item.distance;
    }

    if (groupRef.current) groupRef.current.position.set(x, y, z);
    positionsRef.current[item.id] = new THREE.Vector3(x, y, z);

    if (meshRef.current) meshRef.current.rotation.y += delta * 0.25;
    if (reticleRef.current) reticleRef.current.rotation.z -= delta * 0.9;
    if (dysonRef.current) {
      dysonRef.current.rotation.y += delta * 0.5;
      dysonRef.current.rotation.x += delta * 0.3;
    }
  });

  const isSelfLuminous = item.id === 'sun' || item.category === 'deep_space' || item.category === 'easter_egg';
  const showLabel = hovered || isSelected;

  return (
    <>
      {item.distance > 0 && (
        <mesh ref={ringRef} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[item.distance - 0.035, item.distance + 0.035, isMobile ? 72 : 128]} />
          <meshBasicMaterial
            color={
              item.category === 'moon'
                ? '#38bdf8'
                : item.category === 'easter_egg'
                ? '#10b981'
                : isSelected || hovered
                ? '#38bdf8'
                : '#1e293b'
            }
            transparent
            opacity={item.category === 'moon' ? 0.28 : item.category === 'easter_egg' ? 0.22 : isSelected || hovered ? 0.85 : 0.35}
            side={THREE.DoubleSide}
          />
        </mesh>
      )}

      <group ref={groupRef}>
        <mesh
          ref={meshRef}
          onClick={(e) => {
            e.stopPropagation();
            onSelect(item);
          }}
          onPointerOver={(e) => {
            e.stopPropagation();
            document.body.style.cursor = 'pointer';
            setHovered(true);
          }}
          onPointerOut={() => {
            document.body.style.cursor = 'auto';
            setHovered(false);
          }}
        >
          {item.id === 'voyager1' ? (
            <octahedronGeometry args={[item.radius, 0]} />
          ) : (
            <sphereGeometry args={[item.radius, sphereSegments, sphereSegments]} />
          )}
          {item.isWormhole ? (
            <meshStandardMaterial color="#020617" metalness={1} roughness={0.05} />
          ) : isSelfLuminous ? (
            <meshBasicMaterial
              map={maps.map}
              color={item.id === 'voyager1' ? '#34d399' : '#ffffff'}
              transparent={isCutawayActive}
              opacity={isCutawayActive ? 0.16 : 1}
              wireframe={isCutawayActive}
              depthWrite={!isCutawayActive}
            />
          ) : (
            <meshStandardMaterial
              map={maps.map}
              bumpMap={maps.bumpMap}
              bumpScale={item.category === 'solar' && ['jupiter', 'saturn', 'uranus', 'neptune'].includes(item.id) ? 0.04 : 0.14}
              roughnessMap={maps.roughnessMap}
              roughness={0.85}
              metalness={0.08}
              transparent={isCutawayActive}
              opacity={isCutawayActive ? 0.18 : 1}
              wireframe={isCutawayActive}
              depthWrite={!isCutawayActive}
            />
          )}
        </mesh>

        {isCutawayActive && (
          <group>
            {layers.map((layer, lIdx) => (
              <group key={layer.en}>
                <mesh>
                  <sphereGeometry args={[item.radius * layer.radiusRatio, 32, 32]} />
                  <meshBasicMaterial
                    color={layer.color}
                    transparent
                    opacity={lIdx === 0 ? 0.98 : 0.42 - lIdx * 0.08}
                    depthWrite={lIdx === 0}
                  />
                </mesh>
                <mesh rotation={[Math.PI / 2, 0, 0]}>
                  <ringGeometry args={[item.radius * layer.radiusRatio * 0.99, item.radius * layer.radiusRatio * 1.03, 48]} />
                  <meshBasicMaterial color={layer.color} side={THREE.DoubleSide} transparent opacity={0.9} />
                </mesh>
              </group>
            ))}
          </group>
        )}

        {item.hasDysonSphere && (
          <group ref={dysonRef}>
            <mesh rotation={[0.4, 0, 0]}>
              <torusGeometry args={[item.radius * 1.45, 0.08, 8, 48]} />
              <meshBasicMaterial color="#38bdf8" />
            </mesh>
            <mesh rotation={[-0.6, 0.8, 0]}>
              <torusGeometry args={[item.radius * 1.65, 0.08, 8, 48]} />
              <meshBasicMaterial color="#fbbf24" />
            </mesh>
            <mesh rotation={[1.1, -0.4, 0.5]}>
              <torusGeometry args={[item.radius * 1.85, 0.06, 8, 48]} />
              <meshBasicMaterial color="#34d399" />
            </mesh>
          </group>
        )}

        {item.isWormhole && (
          <mesh scale={1.15}>
            <sphereGeometry args={[item.radius, 24, 24]} />
            <meshBasicMaterial color="#38bdf8" wireframe transparent opacity={0.55} />
          </mesh>
        )}

        <mesh scale={isSelfLuminous ? 1.24 : 1.08}>
          <sphereGeometry args={[item.radius, 24, 24]} />
          <meshBasicMaterial
            color={wavelength === 'infrared' ? '#f97316' : wavelength === 'xray' ? '#a855f7' : item.color}
            transparent
            opacity={isSelfLuminous ? 0.28 : 0.16}
            side={THREE.BackSide}
            blending={THREE.AdditiveBlending}
          />
        </mesh>

        {item.hasRings && (
          <mesh rotation={[Math.PI / 2.4, 0.2, 0]}>
            <ringGeometry args={[item.radius * 1.35, item.radius * 2.25, 48]} />
            <meshStandardMaterial color="#d6c289" transparent opacity={0.82} side={THREE.DoubleSide} />
          </mesh>
        )}

        {(hovered || isSelected) && (
          <mesh ref={reticleRef}>
            <ringGeometry args={[item.radius * 1.42, item.radius * 1.52, 48]} />
            <meshBasicMaterial color="#38bdf8" side={THREE.DoubleSide} transparent opacity={0.95} />
          </mesh>
        )}

        {showLabel && (
          <Html position={[0, item.radius + 0.85, 0]} center distanceFactor={25} zIndexRange={[10, 0]}>
            <div className="flex flex-col items-center pointer-events-auto" dir="rtl">
              <button
                onClick={() => onSelect(item)}
                className={`sci-fi-cut px-3 py-1 text-xs backdrop-blur-xl border transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
                  isSelected
                    ? 'bg-cyan-950/95 border-cyan-400 text-white shadow-[0_0_18px_rgba(56,189,248,0.75)] scale-110'
                    : 'bg-slate-950/85 border-cyan-500/40 text-cyan-100 hover:border-cyan-400'
                }`}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                <span className="font-medium">{item.name}</span>
              </button>
              <div className="w-[1px] h-3 bg-gradient-to-b from-cyan-400 to-transparent" />
            </div>
          </Html>
        )}
      </group>
    </>
  );
}

function TimeEngine({
  isPaused,
  timeSpeed,
  simYearRef,
  onYearSync
}: {
  isPaused: boolean;
  timeSpeed: number;
  simYearRef: React.MutableRefObject<number>;
  onYearSync: (y: number) => void;
}) {
  const frameCounter = useRef(0);

  useFrame((_, delta) => {
    if (!isPaused) {
      simYearRef.current += delta * timeSpeed;
      if (simYearRef.current > 2100) simYearRef.current = 1900;
      if (simYearRef.current < 1900) simYearRef.current = 2100;
    }
    frameCounter.current += 1;
    if (frameCounter.current % 6 === 0) {
      onYearSync(simYearRef.current);
    }
  });

  return null;
}

function CameraRig({
  selected,
  positionsRef,
  isEntering,
  isMobile,
  onEntryFinish
}: {
  selected: CelestialItem | null;
  positionsRef: React.MutableRefObject<Record<string, THREE.Vector3>>;
  isEntering: boolean;
  isMobile: boolean;
  onEntryFinish: () => void;
}) {
  const controls = useRef<any>(null);
  const entryElapsed = useRef(0);
  const isTrackingRef = useRef(false);
  const isReturningOverviewRef = useRef(false);
  const prevSelectedIdRef = useRef<string | null>(null);

  const defaultCamPos = useMemo(
    () => (isMobile ? new THREE.Vector3(0, 34, 72) : new THREE.Vector3(0, 26, 56)),
    [isMobile]
  );

  const entryCurve = useMemo(() => {
    return new THREE.CatmullRomCurve3([
      new THREE.Vector3(270, 155, -270),
      new THREE.Vector3(195, 108, -185),
      new THREE.Vector3(95, 55, -65),
      new THREE.Vector3(32, 34, 15),
      defaultCamPos
    ]);
  }, [defaultCamPos]);

  const targetCurve = useMemo(() => {
    return new THREE.CatmullRomCurve3([
      new THREE.Vector3(160, 85, -160),
      new THREE.Vector3(120, 62, -115),
      new THREE.Vector3(45, 22, -35),
      new THREE.Vector3(8, 3, -4),
      new THREE.Vector3(0, 0, 0)
    ]);
  }, []);

  useEffect(() => {
    if (selected) {
      isTrackingRef.current = true;
      isReturningOverviewRef.current = false;
      prevSelectedIdRef.current = selected.id;
    } else if (prevSelectedIdRef.current !== null) {
      isTrackingRef.current = false;
      isReturningOverviewRef.current = true;
      prevSelectedIdRef.current = null;
    }
  }, [selected]);

  useEffect(() => {
    if (!isEntering && controls.current && !selected) {
      controls.current.object.position.copy(defaultCamPos);
      controls.current.target.set(0, 0, 0);
      controls.current.update();
    }
  }, [isEntering, defaultCamPos]);

  useFrame((state, delta) => {
    if (!controls.current) return;

    if (isEntering) {
      const duration = 4.6;
      entryElapsed.current += delta;
      const rawT = Math.min(1, entryElapsed.current / duration);
      const easeT = rawT < 0.5 ? 4 * rawT * rawT * rawT : 1 - Math.pow(-2 * rawT + 2, 3) / 2;

      const camPos = entryCurve.getPoint(easeT);
      const lookTarget = targetCurve.getPoint(easeT);

      state.camera.position.copy(camPos);
      controls.current.target.copy(lookTarget);
      controls.current.update();

      if (rawT >= 1) {
        onEntryFinish();
      }
      return;
    }

    if (selected && isTrackingRef.current && positionsRef.current[selected.id]) {
      const target = positionsRef.current[selected.id];
      const baseMult = selected.isSpiralGalaxy ? 2.2 : selected.category === 'moon' ? 6.5 : 4.2;
      const distMult = isMobile ? baseMult * 1.65 : baseMult;

      const lookPoint = isMobile
        ? target.clone().add(new THREE.Vector3(0, -selected.radius * 1.05, 0))
        : target;

      const camPos = target.clone().add(
        new THREE.Vector3(
          0,
          isMobile ? selected.radius * 0.45 : selected.radius * 1.2,
          selected.radius * distMult
        )
      );

      controls.current.target.lerp(lookPoint, Math.min(1, delta * 4));
      state.camera.position.lerp(camPos, Math.min(1, delta * 3.5));

      if (state.camera.position.distanceTo(camPos) < 0.25) {
        isTrackingRef.current = false;
      }
    } else if (!selected && isReturningOverviewRef.current) {
      const zeroVec = new THREE.Vector3(0, 0, 0);
      controls.current.target.lerp(zeroVec, Math.min(1, delta * 5));
      state.camera.position.lerp(defaultCamPos, Math.min(1, delta * 4));

      if (state.camera.position.distanceTo(defaultCamPos) < 0.6) {
        isReturningOverviewRef.current = false;
      }
    }

    controls.current.update();
  });

  return (
    <OrbitControls
      ref={controls}
      enableDamping
      dampingFactor={0.07}
      maxDistance={360}
      minDistance={1.2}
      onStart={() => {
        isTrackingRef.current = false;
        isReturningOverviewRef.current = false;
      }}
    />
  );
}

export default function App() {
  const device = useDeviceProfile();

  const [selected, setSelected] = useState<CelestialItem | null>(null);
  const [showFullModal, setShowFullModal] = useState(false);
  const [coreCutaway, setCoreCutaway] = useState(false);
  const [isPaused, setIsPaused] = useState(true);
  const [isEntering, setIsEntering] = useState(true);
  const [showSpacetimeGrid, setShowSpacetimeGrid] = useState(false);
  const [wavelength, setWavelength] = useState<WavelengthMode>('optical');
  const [audioEnabled, setAudioEnabled] = useState(false);
  const [mobileToolsOpen, setMobileToolsOpen] = useState(false);
  const [navCategory, setNavCategory] = useState<'solar' | 'moon' | 'exoplanet'>('solar');

  const simYearRef = useRef<number>(2026.9);
  const [displayYear, setDisplayYear] = useState<number>(2026.9);
  const [timeSpeed, setTimeSpeed] = useState<number>(0.15);
  const [showTimeMachine, setShowTimeMachine] = useState<boolean>(false);
  const [activeBookmarkNote, setActiveBookmarkNote] = useState<string | null>(null);
  const [activeTimeEventYear, setActiveTimeEventYear] = useState<number | null>(null);

  const [activeEvent, setActiveEvent] = useState<ActiveEventType>('none');
  const [selectedTheory, setSelectedTheory] = useState<TheoryEventInfo | null>(null);
  const [showTheoriesGallery, setShowTheoriesGallery] = useState(false);
  const [showSpaceTelescopeModal, setShowSpaceTelescopeModal] = useState(false);

  const [cometTrigger, setCometTrigger] = useState(0);
  const [cometAlert, setCometAlert] = useState<MeteorItem | null>(null);
  const [loggedMeteors, setLoggedMeteors] = useState<Record<string, string>>(() => {
    try {
      const saved = localStorage.getItem('cosmos_logged_meteors');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });
  const [showMeteorLog, setShowMeteorLog] = useState(false);
  const [meteorFilter, setMeteorFilter] = useState<'all' | MeteorRarity>('all');
  const [selectedMeteor, setSelectedMeteor] = useState<MeteorItem | null>(null);

  const [showComparator, setShowComparator] = useState(false);
  const [comparePair, setComparePair] = useState<[string, string]>(['earth', 'jupiter']);

  const [showSkyMap, setShowSkyMap] = useState(false);
  const [skyMapCity, setSkyMapCity] = useState('tehran');

  // وضعیت‌های تور فضایی خودکار و دستیار پیش‌دستانه
  const [activeTour, setActiveTour] = useState<ActiveTour | null>(null);
  const [proactiveBubble, setProactiveBubble] = useState<{ text: string; followUpPrompt: string } | null>(null);
  const lastProactiveTriggerRef = useRef<string>('');

  const [chatOpen, setChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [isAgentThinking, setIsAgentThinking] = useState(false);
  const [messages, setMessages] = useState<{ role: 'ai' | 'user'; text: string; actionTag?: string }[]>([
    { role: 'ai', text: 'سلام کاوشگر! به سیستم اکتشاف COSMOS خوش آمدی. می‌تونی بگی «منو ببر به زحل»، «یه تور از قمرهای اقیانوسی برام بذار» یا هر سوال نجومی بپرسی!' }
  ]);

  const positionsRef = useRef<Record<string, THREE.Vector3>>({});
  const solarBodies = useMemo(() => UNIVERSE_DATA.filter((i) => i.category === 'solar'), []);
  const moonBodies = useMemo(() => UNIVERSE_DATA.filter((i) => i.category === 'moon'), []);
  const exoplanetBodies = useMemo(() => UNIVERSE_DATA.filter((i) => i.category === 'exoplanet'), []);

  const selectedLayers = useMemo(() => (selected ? getInternalLayers(selected) : []), [selected]);

  const filteredMeteors = useMemo(() => {
    if (meteorFilter === 'all') return METEOR_CATALOG;
    return METEOR_CATALOG.filter((m) => m.rarity === meteorFilter);
  }, [meteorFilter]);

  useEffect(() => {
    spaceAudio.updateCosmicSound(selected, activeEvent);
  }, [selected, activeEvent, audioEnabled]);

  // منطق تور فضایی خودکار (حرکت خودکار بین ایستگاه‌ها)
  useEffect(() => {
    if (!activeTour) return;
    const stop = activeTour.stops[activeTour.currentIndex];
    if (!stop) {
      setActiveTour(null);
      return;
    }

    const targetBody = UNIVERSE_DATA.find((b) => b.id === stop.body_id.toLowerCase());
    if (targetBody) {
      setActiveEvent('none');
      setSelectedTheory(null);
      setSelected(targetBody);
      setCoreCutaway(Boolean(stop.scan_core));
    }

    const timer = setTimeout(() => {
      if (activeTour.currentIndex + 1 < activeTour.stops.length) {
        setActiveTour((prev) => (prev ? { ...prev, currentIndex: prev.currentIndex + 1 } : null));
      } else {
        setActiveTour(null);
        setCoreCutaway(false);
        setActiveBookmarkNote('✨ تور فضایی با موفقیت به پایان رسید!');
        setTimeout(() => setActiveBookmarkNote(null), 5000);
      }
    }, 9500);

    return () => clearTimeout(timer);
  }, [activeTour]);

  // دستیار پیش‌دستانه: واکنش هوشمند به مکث کاربر روی یک جرم آسمانی
  useEffect(() => {
    if (!selected || isEntering || chatOpen || activeTour) return;
    if (lastProactiveTriggerRef.current === selected.id) return;

    const idleTimer = setTimeout(async () => {
      if (chatOpen || activeTour) return;
      lastProactiveTriggerRef.current = selected.id;
      try {
        const apiBaseUrl = import.meta.env.VITE_API_URL || (import.meta.env.DEV ? 'http://127.0.0.1:8000' : '');
        const res = await fetch(`${apiBaseUrl}/api/agent`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            message: `کاربر بیش از ۱۰ ثانیه است که روی «${selected.name}» (${selected.en}) متمرکز شده است. یک نکته کوتاه و شگفت‌انگیز درباره آن بگو و پیشنهاد بده ساختار درونی یا مقایسه مقیاسش را ببیند.`,
            current_body: selected.name,
            current_event: activeEvent,
            wavelength,
            current_year: displayYear,
            is_proactive: true
          })
        });
        if (!res.ok) return;
        const data = await res.json();
        if (data.reply) {
          setProactiveBubble({
            text: data.reply,
            followUpPrompt: `ساختار درونی و شگفتی‌های «${selected.name}» را نشان بده و بیشتر توضیح بده.`
          });
          setTimeout(() => setProactiveBubble(null), 11000);
        }
      } catch {
        // در صورت آفلاین بودن بک‌اند خطایی نمایش داده نشود
      }
    }, 12000);

    return () => clearTimeout(idleTimer);
  }, [selected, isEntering, chatOpen, activeTour]);

  const handleToggleAudio = (forceState?: boolean) => {
    const next = typeof forceState === 'boolean' ? forceState : !audioEnabled;
    setAudioEnabled(next);
    spaceAudio.setEnabled(next);
    if (next) {
      spaceAudio.updateCosmicSound(selected, activeEvent);
    }
  };

  const formatSimDate = (decimalYear: number) => {
    const year = Math.floor(decimalYear);
    const monthNames = ['ژانویه', 'فوریه', 'مارس', 'آوریل', 'مه', 'ژوئن', 'ژوئیه', 'اوت', 'سپتامبر', 'اکتبر', 'نوامبر', 'دسامبر'];
    const monthIdx = Math.min(11, Math.floor((decimalYear - year) * 12));
    return `${monthNames[monthIdx]} ${year}`;
  };

  const handleJumpToYear = (year: number, note?: string, focusBodyId?: string) => {
    simYearRef.current = year;
    setDisplayYear(year);
    setIsPaused(true);
    setShowTimeMachine(true);
    setActiveTimeEventYear(year);
    if (device.isMobile) setChatOpen(false);
    if (note) {
      setActiveBookmarkNote(note);
      setTimeout(() => setActiveBookmarkNote(null), 7000);
    }
    if (focusBodyId) {
      const target = UNIVERSE_DATA.find((b) => b.id === focusBodyId);
      if (target) handleSelect(target);
    }
  };

  const handleSelect = (item: CelestialItem | null) => {
    setSelected(item);
    setShowFullModal(false);
    if (!item) {
      setCoreCutaway(false);
    } else if (device.isMobile) {
      setChatOpen(false);
      setShowTimeMachine(false);
      setMobileToolsOpen(false);
    }
  };

  const handleTriggerEvent = (theory: TheoryEventInfo) => {
    setSelected(null);
    setCoreCutaway(false);
    setActiveTour(null);
    setActiveTimeEventYear(null);
    setActiveEvent(theory.id);
    setSelectedTheory(theory);
    if (device.isMobile) {
      setChatOpen(false);
      setMobileToolsOpen(false);
    }
  };

  const handleCometPass = (meteor: MeteorItem) => {
    spaceAudio.playMeteorPassEffect(meteor.rarity);

    setCometAlert(meteor);
    setTimeout(() => {
      setCometAlert((curr) => (curr?.id === meteor.id ? null : curr));
    }, 7500);

    // واکنش پیش‌دستانه خلبان هوشمند هنگام عبور شهاب‌سنگ کمیاب یا افسانه‌ای
    if ((meteor.rarity === 'rare' || meteor.rarity === 'legendary') && !chatOpen && !activeTour) {
      setProactiveBubble({
        text: `📡 حسگرها عبور جرم ${meteor.rarityLabel} «${meteor.name}» از منشأ ${meteor.origin} را ثبت کردند! می‌خوای تحلیلش کنم؟`,
        followUpPrompt: `درباره شهاب‌سنگ و جرم «${meteor.name}» (${meteor.en}) که الان از کنار منظومه رد شد توضیح بده.`
      });
      setTimeout(() => setProactiveBubble(null), 10000);
    }

    setLoggedMeteors((prev) => {
      if (prev[meteor.id]) {
        return prev;
      }

      const nowTime = new Date().toLocaleTimeString('fa-IR', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      });
      const updated = {
        ...prev,
        [meteor.id]: nowTime
      };
      localStorage.setItem('cosmos_logged_meteors', JSON.stringify(updated));

      if (Object.keys(updated).length === METEOR_CATALOG.length) {
        setTimeout(() => {
          setActiveBookmarkNote('🏆 تبریک! پرونده تمام ۱۸ شهاب‌سنگ و جرم میان‌ستاره‌ای در دفترچه تکمیل شد.');
          setTimeout(() => setActiveBookmarkNote(null), 7000);
        }, 7600);
      }

      return updated;
    });
  };

  const handleOpenMeteorFromAlert = (meteor: MeteorItem) => {
    setCometAlert(null);
    setMeteorFilter('all');
    setSelectedMeteor(meteor);
    setShowMeteorLog(true);
    setMobileToolsOpen(false);
  };

  const sendPromptToAgent = async (promptText: string) => {
    if (!promptText.trim() || isAgentThinking) return;
    setProactiveBubble(null);
    if (device.isMobile) {
      setSelected(null);
      setSelectedTheory(null);
      setShowTimeMachine(false);
      setMobileToolsOpen(false);
    }
    setChatOpen(true);
    setChatInput('');
    const currentHistory = [...messages];
    setMessages((prev) => [...prev, { role: 'user', text: promptText }]);
    setIsAgentThinking(true);

    try {
      const apiBaseUrl = import.meta.env.VITE_API_URL || (import.meta.env.DEV ? 'http://127.0.0.1:8000' : '');
      const res = await fetch(`${apiBaseUrl}/api/agent`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: promptText,
          history: currentHistory.slice(-6),
          current_body: selected?.name || null,
          current_event: activeEvent,
          wavelength,
          current_year: displayYear
        })
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.detail || 'خطا در ارتباط با سرور');

      let executedTag = '';

      if (Array.isArray(data.actions)) {
        for (const act of data.actions) {
          if (act.name === 'navigate_to_body' && act.args?.body_id) {
            const cleanId = String(act.args.body_id).trim().toLowerCase();
            const target = UNIVERSE_DATA.find((b) => b.id.toLowerCase() === cleanId);
            if (target) {
              setActiveTour(null);
              setActiveEvent('none');
              setSelectedTheory(null);
              handleSelect(target);
              executedTag = `ناوبری خودکار به: ${target.name}`;
            }
          } else if (act.name === 'start_guided_tour' && Array.isArray(act.args?.stops) && act.args.stops.length > 0) {
            setChatOpen(false);
            setActiveTour({
              title: act.args.tour_title || 'تور اکتشافی کیهان',
              stops: act.args.stops,
              currentIndex: 0
            });
            executedTag = `شروع تور: ${act.args.tour_title || 'تور فضایی'}`;
          } else if (act.name === 'trigger_cosmic_event' && act.args?.event_id) {
            const evId = act.args.event_id as ActiveEventType;
            if (evId === 'none') {
              setActiveEvent('none');
              setSelectedTheory(null);
              executedTag = 'بازگشت به منظومه شمسی';
            } else {
              const theory = COSMIC_THEORIES.find((t) => t.id === evId);
              if (theory) {
                handleTriggerEvent(theory);
                executedTag = `شبیه‌سازی: ${theory.shortTitle}`;
              }
            }
          } else if (act.name === 'set_telescope_wavelength' && act.args?.mode) {
            setWavelength(act.args.mode as WavelengthMode);
            executedTag = `طیف تلسکوپ: ${act.args.mode}`;
          } else if (act.name === 'toggle_spacetime_grid') {
            setShowSpacetimeGrid(Boolean(act.args?.visible));
            executedTag = act.args?.visible ? 'فعال‌سازی شبکه فضا-زمان' : 'غیرفعال‌سازی شبکه فضا-زمان';
          } else if (act.name === 'launch_random_comet') {
            setCometTrigger((c) => c + 1);
            executedTag = 'ارسال شهاب‌سنگ رصدی';
          } else if (act.name === 'compare_celestial_bodies' && act.args?.body1_id && act.args?.body2_id) {
            setComparePair([String(act.args.body1_id).toLowerCase(), String(act.args.body2_id).toLowerCase()]);
            setShowComparator(true);
            executedTag = `مقایسه مقیاس: ${act.args.body1_id} و ${act.args.body2_id}`;
          } else if (act.name === 'set_time_machine_year' && typeof act.args?.year === 'number') {
            handleJumpToYear(act.args.year, `پرش زمانی ایجنت به سال ${Math.floor(act.args.year)} میلادی`);
            executedTag = `سفر در زمان به سال ${Math.floor(act.args.year)}`;
          } else if (act.name === 'open_earth_sky_map') {
            if (act.args?.city_id) setSkyMapCity(act.args.city_id);
            setShowSkyMap(true);
            executedTag = `باز کردن نقشه آسمان شب (${act.args?.city_id || 'تهران'})`;
          } else if (act.name === 'toggle_space_audio') {
            const state = Boolean(act.args?.enabled);
            handleToggleAudio(state);
            executedTag = state ? 'فعال‌سازی آکوستیک فضایی' : 'قطع صدای کیهانی';
          } else if (act.name === 'toggle_core_cutaway') {
            const state = Boolean(act.args?.enabled);
            if (act.args?.target_body_id) {
              const target = UNIVERSE_DATA.find((b) => b.id === String(act.args.target_body_id).toLowerCase());
              if (target) {
                setActiveEvent('none');
                setSelectedTheory(null);
                setSelected(target);
              }
            }
            setCoreCutaway(state);
            executedTag = state ? 'اسکن سه‌بعدی لایه‌های درونی' : 'بستن اسکن لایه‌ها';
          }
        }
      }

      setMessages((prev) => [
        ...prev,
        { role: 'ai', text: data.reply, actionTag: executedTag || undefined }
      ]);
    } catch (err: any) {
      setMessages((prev) => [
        ...prev,
        { role: 'ai', text: `⚠️ خطای ارتباط با مغز ایجنت: ${err.message}` }
      ]);
    } finally {
      setIsAgentThinking(false);
    }
  };

  const handleSend = () => sendPromptToAgent(chatInput);

  const handleAskAboutObservation = (obs: TelescopeObservation) => {
    const prompt = `داده‌های رصدی تصویر «${obs.title}» که توسط تلسکوپ ${obs.telescope} و ابزار ${obs.instrument} در فاصله ${obs.distance} ثبت شده را به صورت علمی برای من تحلیل کن.`;
    sendPromptToAgent(prompt);
  };

  const epistemicBadge = selected ? getEpistemicBadge(selected) : null;
  const theoryAccuracy = selectedTheory ? getTheoryAccuracyBadge(selectedTheory.id) : null;

  const activeNavList =
    navCategory === 'solar' ? solarBodies : navCategory === 'moon' ? moonBodies : exoplanetBodies;

  const currentTourStop = activeTour ? activeTour.stops[activeTour.currentIndex] : null;

  return (
    <div className="relative w-full h-[100dvh] bg-[#010308] text-white overflow-hidden select-none" dir="rtl">
      <Canvas
        dpr={device.dpr}
        gl={{ antialias: !device.isMobile, powerPreference: 'high-performance' }}
        camera={{ position: [270, 155, -270], fov: device.isMobile ? 54 : 46 }}
        onPointerMissed={() => handleSelect(null)}
      >
        <color attach="background" args={[wavelength === 'infrared' ? '#0c0303' : wavelength === 'xray' ? '#050212' : '#010206']} />
        <ambientLight intensity={0.28} />
        <pointLight position={[0, 0, 0]} intensity={3.8} color="#FFF3D6" decay={0} />
        <Stars radius={320} depth={120} count={device.starCount} factor={5.5} saturation={0.65} fade speed={isEntering ? 4.2 : 0.6} />

        <MilkyWayIntroGalaxy active={isEntering} isMobile={device.isMobile} />
        <HyperspaceWarpStreaks active={isEntering} isMobile={device.isMobile} />

        <TimeEngine
          isPaused={isPaused}
          timeSpeed={timeSpeed}
          simYearRef={simYearRef}
          onYearSync={setDisplayYear}
        />

        <SpacetimeGrid visible={showSpacetimeGrid && activeEvent === 'none'} isMobile={device.isMobile} />
        <AsteroidBelt isMobile={device.isMobile} />
        <RandomComet triggerKey={cometTrigger} isEntering={isEntering} onCometPass={handleCometPass} />
        <TimeBookmarkVisualFX eventYear={activeTimeEventYear} positionsRef={positionsRef} />
        <CosmicEventSimulation activeEvent={activeEvent} simParticles={device.simParticles} />

        {activeEvent === 'none' && UNIVERSE_DATA.map((item, idx) =>
          item.isSpiralGalaxy ? (
            <DeepSpaceGalaxy
              key={item.id}
              item={item}
              isSelected={selected?.id === item.id}
              wavelength={wavelength}
              galaxyParticles={device.galaxyParticles}
              onSelect={handleSelect}
              positionsRef={positionsRef}
            />
          ) : (
            <CelestialNode
              key={item.id}
              item={item}
              index={idx}
              isSelected={selected?.id === item.id}
              coreCutaway={coreCutaway}
              wavelength={wavelength}
              isMobile={device.isMobile}
              sphereSegments={device.sphereSegments}
              simYearRef={simYearRef}
              onSelect={handleSelect}
              positionsRef={positionsRef}
            />
          )
        )}

        <CameraRig
          selected={selected}
          positionsRef={positionsRef}
          isEntering={isEntering}
          isMobile={device.isMobile}
          onEntryFinish={() => setIsEntering(false)}
        />
      </Canvas>

      {/* دکمه مینیمال رد کردن انیمیشن ورود */}
      {isEntering && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 pointer-events-auto">
          <button
            onClick={() => setIsEntering(false)}
            className="cosmic-btn sci-fi-cut px-4 py-1.5 text-[11px] font-bold bg-slate-950/75 backdrop-blur-md border border-slate-700/80 hover:border-cyan-400 text-slate-300 hover:text-white flex items-center gap-1.5 cursor-pointer transition-all"
          >
            <FastForward className="w-3.5 h-3.5 text-cyan-400" />
            <span>رد کردن</span>
          </button>
        </div>
      )}

      {/* کنسول زنده تور فضایی خودکار (Guided Tour HUD) */}
      {activeTour && currentTourStop && (
        <div className="fixed top-20 sm:top-28 left-1/2 -translate-x-1/2 z-30 w-[92vw] max-w-lg sci-fi-cut bg-slate-950/95 backdrop-blur-2xl border border-cyan-400/70 shadow-[0_0_35px_rgba(34,211,238,0.35)] p-3.5">
          <div className="flex items-center justify-between gap-2 border-b border-cyan-500/25 pb-2">
            <div className="flex items-center gap-2 min-w-0">
              <Navigation className="w-4 h-4 text-cyan-400 animate-pulse shrink-0" />
              <div className="min-w-0">
                <div className="text-[10px] font-mono text-cyan-300">
                  GUIDED TOUR • ایستگاه {activeTour.currentIndex + 1} از {activeTour.stops.length}
                </div>
                <div className="text-xs font-bold text-white truncate">{activeTour.title}</div>
              </div>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                onClick={() => {
                  if (activeTour.currentIndex + 1 < activeTour.stops.length) {
                    setActiveTour({ ...activeTour, currentIndex: activeTour.currentIndex + 1 });
                  } else {
                    setActiveTour(null);
                    setCoreCutaway(false);
                  }
                }}
                className="cosmic-btn px-2.5 py-1 text-[10px] font-bold rounded bg-cyan-500/25 border border-cyan-400/60 text-cyan-100 flex items-center gap-1 cursor-pointer"
              >
                <span>بعدی</span>
                <SkipForward className="w-3 h-3" />
              </button>
              <button
                onClick={() => { setActiveTour(null); setCoreCutaway(false); }}
                className="w-6 h-6 rounded-full bg-slate-900 border border-slate-700 text-slate-300 hover:text-white flex items-center justify-center cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
          <p className="mt-2 text-xs text-slate-200 leading-5">
            {currentTourStop.narration}
          </p>
        </div>
      )}

      {/* بنرهای اعلان رصدی همراه با دکمه ضربدر بستن سریع */}
      {(cometAlert || activeBookmarkNote) && !activeTour && (
        <div className="fixed top-20 sm:top-28 left-1/2 -translate-x-1/2 z-30 w-[90vw] max-w-sm flex flex-col items-center gap-2 pointer-events-none">
          {cometAlert && (
            <div
              className={`pointer-events-auto sci-fi-cut w-full px-3 py-2 backdrop-blur-xl border flex items-center justify-between gap-2 transition-all ${
                cometAlert.rarity === 'legendary'
                  ? 'bg-purple-950/95 border-purple-400 text-purple-100 shadow-[0_0_25px_rgba(192,132,252,0.65)]'
                  : cometAlert.rarity === 'rare'
                  ? 'bg-amber-950/95 border-amber-400 text-amber-100 shadow-[0_0_20px_rgba(251,191,36,0.45)]'
                  : 'bg-sky-950/95 border-sky-400 text-sky-100 shadow-[0_0_18px_rgba(56,189,248,0.4)]'
              }`}
            >
              <button
                onClick={() => handleOpenMeteorFromAlert(cometAlert)}
                className="flex items-center gap-2 min-w-0 flex-1 text-right cursor-pointer"
              >
                <AlertTriangle className="w-4 h-4 shrink-0 animate-pulse" style={{ color: cometAlert.color }} />
                <div className="text-[11px] min-w-0">
                  <div className="font-bold truncate">
                    رصد ({cometAlert.rarityLabel}): {cometAlert.name}
                  </div>
                  <div className="text-[10px] opacity-80 truncate">
                    مشاهده در لاگ رصدی ↖
                  </div>
                </div>
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setCometAlert(null);
                }}
                aria-label="بستن اعلان"
                className="w-6 h-6 rounded-full bg-black/30 hover:bg-black/50 border border-white/15 flex items-center justify-center shrink-0 cursor-pointer text-white/80 hover:text-white"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
          {activeBookmarkNote && (
            <div className="pointer-events-auto sci-fi-cut w-full px-3 py-2 bg-emerald-950/95 border border-emerald-400 text-emerald-100 shadow-[0_0_20px_rgba(16,185,129,0.35)] text-[11px] flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <History className="w-4 h-4 text-emerald-400 shrink-0" />
                <span className="leading-4">{activeBookmarkNote}</span>
              </div>
              <button
                onClick={() => setActiveBookmarkNote(null)}
                aria-label="بستن پیام"
                className="w-6 h-6 rounded-full bg-black/30 hover:bg-black/50 border border-white/15 flex items-center justify-center shrink-0 cursor-pointer text-white/80 hover:text-white"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      )}

      {/* هدر واکنش‌گرا */}
      <header
        className={`absolute top-2.5 sm:top-4 right-3 left-3 sm:right-5 sm:left-5 flex flex-col gap-1.5 sm:gap-2 pointer-events-none transition-all duration-700 ${
          isEntering ? 'opacity-0 -translate-y-4' : 'opacity-100 translate-y-0'
        }`}
      >
        <div className="flex justify-between items-center gap-2">
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="w-8 h-8 sm:w-10 sm:h-10 sci-fi-cut bg-gradient-to-br from-cyan-500/20 to-purple-500/20 border border-cyan-400/50 flex items-center justify-center shadow-[0_0_20px_rgba(34,211,238,0.25)] shrink-0">
              <Compass className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-300 animate-spin" style={{ animationDuration: '14s' }} />
            </div>
            <div>
              <h1 className="text-sm sm:text-base font-black text-transparent bg-clip-text bg-gradient-to-l from-cyan-200 via-sky-400 to-purple-400 font-scifi">
                COSMOS
              </h1>
              <p className="hidden sm:block text-[10px] font-scifi text-slate-400 tracking-wider">ASTRO-LAB // EXPLORATION SYSTEM</p>
            </div>
          </div>

          <div className="pointer-events-auto flex items-center gap-1.5 sm:gap-2">
            <button
              onClick={() => setShowSpaceTelescopeModal(true)}
              className="cosmic-btn sci-fi-cut flex items-center gap-1.5 px-2.5 sm:px-3.5 py-1.5 sm:py-2 text-[11px] sm:text-xs font-bold bg-gradient-to-r from-sky-500/25 via-indigo-500/20 to-sky-500/25 border border-sky-400/70 text-sky-100 cursor-pointer"
            >
              <Telescope className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-sky-300" />
              <span>{device.isMobile ? 'رصدخانه' : 'رصدخانه JWST و هابل'}</span>
            </button>

            <button
              onClick={() => setShowTheoriesGallery(true)}
              className="cosmic-btn sci-fi-cut flex items-center gap-1.5 px-2.5 sm:px-3.5 py-1.5 sm:py-2 text-[11px] sm:text-xs font-bold bg-gradient-to-r from-amber-500/25 via-orange-500/20 to-amber-500/25 border border-amber-400/70 text-amber-100 cursor-pointer"
            >
              <Atom className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-300 animate-spin" style={{ animationDuration: '10s' }} />
              <span>{device.isMobile ? 'نظریه‌ها' : `نظریه‌ها و شبیه‌سازی‌ها (${COSMIC_THEORIES.length})`}</span>
            </button>

            {device.isMobile && (
              <button
                onClick={() => setMobileToolsOpen(!mobileToolsOpen)}
                className={`cosmic-btn sci-fi-cut p-1.5 border cursor-pointer ${
                  mobileToolsOpen
                    ? 'bg-cyan-500/30 border-cyan-400 text-white'
                    : 'bg-slate-950/90 border-slate-700 text-cyan-300'
                }`}
                title="ابزارهای رصدی"
              >
                <SlidersHorizontal className="w-4 h-4" />
              </button>
            )}

            {activeEvent !== 'none' && (
              <button
                onClick={() => { setActiveEvent('none'); setSelectedTheory(null); }}
                className="cosmic-btn sci-fi-cut px-2.5 py-1.5 sm:py-2 text-[11px] sm:text-xs font-bold bg-red-950/90 border border-red-500/70 text-red-200 cursor-pointer"
              >
                {device.isMobile ? 'خروج ✕' : 'بازگشت به منظومه ✕'}
              </button>
            )}
          </div>
        </div>

        {/* ردیف دوم: نوار ابزارهای رصدی */}
        {(!device.isMobile || mobileToolsOpen) && (
          <div className="flex flex-wrap items-center gap-1.5 pointer-events-auto bg-slate-950/85 sm:bg-transparent p-2 sm:p-0 rounded-xl border border-slate-800 sm:border-none backdrop-blur-xl sm:backdrop-blur-none">
            <button
              onClick={() => handleToggleAudio()}
              className={`cosmic-btn sci-fi-cut flex items-center gap-1.5 px-2.5 sm:px-3 py-1 text-[11px] font-bold border cursor-pointer ${
                audioEnabled
                  ? 'bg-gradient-to-r from-rose-500/30 to-pink-500/25 border-rose-400 text-rose-100'
                  : 'bg-slate-950/85 border-slate-700/90 text-slate-300'
              }`}
            >
              {audioEnabled ? <Volume2 className="w-3.5 h-3.5 text-rose-400 animate-pulse" /> : <VolumeX className="w-3.5 h-3.5 text-slate-400" />}
              <span>{audioEnabled ? 'صدا فعال' : 'صدا'}</span>
            </button>

            <button
              onClick={() => setShowSpacetimeGrid(!showSpacetimeGrid)}
              className={`cosmic-btn sci-fi-cut flex items-center gap-1.5 px-2.5 sm:px-3 py-1 text-[11px] font-semibold border cursor-pointer ${
                showSpacetimeGrid
                  ? 'bg-cyan-500/30 border-cyan-400 text-cyan-100'
                  : 'bg-slate-950/85 border-slate-700/90 text-slate-300'
              }`}
            >
              <Grid className="w-3.5 h-3.5 text-cyan-400" />
              <span>فضا-زمان</span>
            </button>

            <div className="flex items-center bg-slate-950/85 p-0.5 sci-fi-cut border border-slate-700/80">
              <Eye className="w-3.5 h-3.5 text-purple-400 mx-1" />
              {(['optical', 'infrared', 'xray'] as WavelengthMode[]).map((mode) => (
                <button
                  key={mode}
                  onClick={() => setWavelength(mode)}
                  className={`px-2 py-0.5 text-[10px] rounded transition-all cursor-pointer ${
                    wavelength === mode ? 'bg-purple-500/35 text-purple-100 font-bold' : 'text-slate-400'
                  }`}
                >
                  {mode === 'optical' ? 'مرئی' : mode === 'infrared' ? 'فروسرخ' : 'X'}
                </button>
              ))}
            </div>

            <button
              onClick={() => setCometTrigger((c) => c + 1)}
              className="cosmic-btn sci-fi-cut flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold bg-slate-950/85 border border-sky-500/45 text-sky-200 cursor-pointer"
            >
              <Zap className="w-3.5 h-3.5 text-sky-400" />
              <span>شهاب‌سنگ</span>
            </button>

            <button
              onClick={() => { setShowMeteorLog(true); setMobileToolsOpen(false); }}
              className="cosmic-btn sci-fi-cut flex items-center gap-1 px-2.5 py-1 text-[11px] font-bold bg-gradient-to-r from-purple-950/85 to-indigo-950/85 border border-purple-400/55 text-purple-200 cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5 text-purple-300" />
              <span>لاگ ({Object.keys(loggedMeteors).length}/{METEOR_CATALOG.length})</span>
            </button>

            <button
              onClick={() => {
                setComparePair([selected?.id || 'earth', selected?.id === 'trappist1e' ? 'earth' : 'trappist1e']);
                setShowComparator(true);
                setMobileToolsOpen(false);
              }}
              className="cosmic-btn sci-fi-cut flex items-center gap-1 px-2.5 py-1 text-[11px] font-bold bg-gradient-to-r from-cyan-950/85 to-teal-950/85 border border-cyan-400/55 text-cyan-200 cursor-pointer"
            >
              <Scale className="w-3.5 h-3.5 text-cyan-300" />
              <span>مقایسه‌گر</span>
            </button>

            <button
              onClick={() => {
                const next = !showTimeMachine;
                setShowTimeMachine(next);
                if (next && device.isMobile) {
                  setSelected(null);
                  setChatOpen(false);
                }
                setMobileToolsOpen(false);
              }}
              className={`cosmic-btn sci-fi-cut flex items-center gap-1 px-2.5 py-1 text-[11px] font-bold border cursor-pointer ${
                showTimeMachine
                  ? 'bg-emerald-500/30 border-emerald-400 text-emerald-100'
                  : 'bg-slate-950/85 border-slate-700/90 text-slate-300'
              }`}
            >
              <History className="w-3.5 h-3.5 text-emerald-400" />
              <span>ماشین زمان</span>
            </button>

            <button
              onClick={() => { setShowSkyMap(true); setMobileToolsOpen(false); }}
              className="cosmic-btn sci-fi-cut flex items-center gap-1 px-2.5 py-1 text-[11px] font-bold bg-gradient-to-r from-sky-950/90 to-blue-950/90 border border-sky-400/55 text-sky-200 cursor-pointer"
            >
              <Compass className="w-3.5 h-3.5 text-sky-300" />
              <span>آسمان شب</span>
            </button>
          </div>
        )}

        {/* ردیف سوم: ناوبری اجرام */}
        {activeEvent === 'none' && (
          device.isMobile ? (
            !selected && (
              <div className="pointer-events-auto flex flex-col gap-1 bg-slate-950/85 backdrop-blur-xl p-1.5 rounded-xl border border-slate-800/90 transition-all duration-300">
                <div className="flex items-center gap-1">
                  {[
                    { id: 'solar', label: 'منظومه' },
                    { id: 'moon', label: 'قمرها' },
                    { id: 'exoplanet', label: 'فراخورشیدی' }
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setNavCategory(tab.id as 'solar' | 'moon' | 'exoplanet')}
                      className={`px-2.5 py-0.5 text-[10px] rounded-md font-bold cursor-pointer ${
                        navCategory === tab.id
                          ? 'bg-cyan-500/30 text-cyan-200 border border-cyan-400/50'
                          : 'text-slate-400'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
                <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5">
                  {activeNavList.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => handleSelect(item)}
                      className="shrink-0 px-2.5 py-1 rounded-lg text-[11px] font-medium border bg-slate-900/80 border-slate-800 text-slate-300 cursor-pointer"
                    >
                      {item.category === 'exoplanet'
                        ? item.en.split('//')[0].trim()
                        : item.name.replace('قمر ', '')}
                    </button>
                  ))}
                </div>
              </div>
            )
          ) : (
            <div className="flex flex-col gap-1.5 pointer-events-auto self-start max-w-full">
              <nav className="flex flex-wrap items-center gap-1 bg-slate-950/80 backdrop-blur-xl p-1 sci-fi-cut border border-slate-800/95">
                <span className="text-[10px] text-cyan-400 font-bold px-2">منظومه:</span>
                {solarBodies.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => handleSelect(item)}
                    className={`cosmic-btn sci-fi-cut flex items-center gap-1 px-2.5 py-0.5 text-[10px] font-medium border cursor-pointer ${
                      selected?.id === item.id
                        ? 'bg-cyan-500/30 text-white border-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.4)]'
                        : 'bg-slate-900/60 border-slate-800 text-slate-300 hover:border-cyan-500/40 hover:text-white'
                    }`}
                  >
                    <Crosshair className="w-2.5 h-2.5 text-cyan-400" />
                    <span>{item.name}</span>
                  </button>
                ))}
              </nav>

              <div className="flex flex-wrap gap-1.5">
                <nav className="flex flex-wrap items-center gap-1 bg-slate-950/80 backdrop-blur-xl p-1 sci-fi-cut border border-sky-500/35">
                  <span className="text-[10px] text-sky-400 font-bold px-1.5 flex items-center gap-1">
                    <Orbit className="w-3 h-3" />
                    <span>قمرهای اقیانوسی:</span>
                  </span>
                  {moonBodies.map((m) => (
                    <button
                      key={m.id}
                      onClick={() => handleSelect(m)}
                      className={`cosmic-btn sci-fi-cut px-2.5 py-0.5 text-[10px] font-medium border cursor-pointer ${
                        selected?.id === m.id ? 'bg-sky-500/35 text-white border-sky-400' : 'bg-slate-900/65 border-slate-800 text-sky-200 hover:border-sky-400/50'
                      }`}
                    >
                      {m.name.replace('قمر ', '')}
                    </button>
                  ))}
                </nav>

                <nav className="flex flex-wrap items-center gap-1 bg-slate-950/80 backdrop-blur-xl p-1 sci-fi-cut border border-emerald-500/35">
                  <span className="text-[10px] text-emerald-400 font-bold px-1.5 flex items-center gap-1">
                    <Globe2 className="w-3 h-3" />
                    <span>فراخورشیدی‌ها:</span>
                  </span>
                  {exoplanetBodies.map((ex) => (
                    <button
                      key={ex.id}
                      onClick={() => handleSelect(ex)}
                      className={`cosmic-btn sci-fi-cut px-2.5 py-0.5 text-[10px] font-mono border cursor-pointer ${
                        selected?.id === ex.id ? 'bg-emerald-500/35 text-white border-emerald-400' : 'bg-slate-900/65 border-slate-800 text-emerald-200 hover:border-emerald-400/50'
                      }`}
                    >
                      {ex.en.split('//')[0].trim()}
                    </button>
                  ))}
                </nav>
              </div>
            </div>
          )
        )}
      </header>

      {/* کنسول ماشین زمان کیهانی */}
      {showTimeMachine && activeEvent === 'none' && !isEntering && (
        <div className="fixed bottom-3 sm:bottom-6 left-1/2 -translate-x-1/2 z-30 w-[95vw] max-w-xl sci-fi-cut bg-slate-950/95 backdrop-blur-2xl border border-emerald-500/50 shadow-[0_0_35px_rgba(16,185,129,0.22)] p-2.5 sm:p-3 transition-all duration-300">
          <div className="flex items-center justify-between gap-2 mb-2">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsPaused(!isPaused)}
                className="cosmic-btn p-1.5 rounded-lg bg-emerald-500/20 border border-emerald-400/50 text-emerald-300 cursor-pointer"
              >
                {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
              </button>
              <div>
                <div className="text-[9px] sm:text-[10px] text-emerald-400 font-mono">TIME MACHINE</div>
                <div className="text-xs font-bold text-white font-mono">{formatSimDate(displayYear)}</div>
              </div>
              {activeTimeEventYear && (
                <button
                  onClick={() => {
                    setActiveTimeEventYear(null);
                    setActiveBookmarkNote(null);
                  }}
                  className="cosmic-btn px-2 py-0.5 text-[10px] rounded bg-red-950/80 border border-red-500/50 text-red-200 cursor-pointer"
                >
                  حذف افکت ✕
                </button>
              )}
            </div>

            <div className="flex items-center gap-1 text-[10px]">
              {[
                { label: '1x', spd: 0.15 },
                { label: '10x', spd: 1.5 },
                { label: '40x', spd: 6.0 }
              ].map((s) => (
                <button
                  key={s.label}
                  onClick={() => { setTimeSpeed(s.spd); setIsPaused(false); }}
                  className={`cosmic-btn px-2 py-0.5 rounded border cursor-pointer ${
                    !isPaused && timeSpeed === s.spd
                      ? 'bg-emerald-500/30 border-emerald-400 text-emerald-200 font-bold'
                      : 'bg-slate-900 border-slate-800 text-slate-400'
                  }`}
                >
                  {s.label}
                </button>
              ))}
              <button
                onClick={() => setShowTimeMachine(false)}
                className="w-6 h-6 rounded-full bg-slate-900 border border-slate-700 text-slate-400 hover:text-white flex items-center justify-center cursor-pointer mr-1"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <input
            type="range"
            min={1900}
            max={2100}
            step={0.1}
            value={displayYear}
            onChange={(e) => {
              const val = parseFloat(e.target.value);
              simYearRef.current = val;
              setDisplayYear(val);
              setIsPaused(true);
              setActiveTimeEventYear(null);
            }}
            className="w-full accent-emerald-400 cursor-pointer h-1.5 bg-slate-800 rounded-lg"
          />

          <div className="mt-2 flex sm:flex-wrap gap-1.5 overflow-x-auto no-scrollbar sm:justify-center pb-0.5">
            {TIME_BOOKMARKS.map((bm) => (
              <button
                key={bm.year}
                onClick={() => handleJumpToYear(bm.year, bm.description, bm.focusBodyId)}
                className={`shrink-0 cosmic-btn px-2.5 py-1 text-[10px] rounded border cursor-pointer ${
                  activeTimeEventYear === bm.year
                    ? 'bg-emerald-500/35 border-emerald-400 text-white font-bold'
                    : 'bg-slate-900/90 hover:bg-emerald-950/70 border-slate-800 text-slate-300'
                }`}
              >
                {bm.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* مودال‌های Lazy Loaded */}
      <Suspense fallback={null}>
        {showTheoriesGallery && (
          <TheoriesGalleryModal
            isOpen={showTheoriesGallery}
            onClose={() => setShowTheoriesGallery(false)}
            theories={COSMIC_THEORIES}
            activeEvent={activeEvent}
            onSelectTheory={handleTriggerEvent}
          />
        )}

        {showSpaceTelescopeModal && (
          <SpaceTelescopeObservatoryModal
            isOpen={showSpaceTelescopeModal}
            onClose={() => setShowSpaceTelescopeModal(false)}
            onAskAgentAboutObservation={handleAskAboutObservation}
          />
        )}

        {showComparator && (
          <ScaleComparatorModal
            isOpen={showComparator}
            onClose={() => setShowComparator(false)}
            initialBody1Id={comparePair[0]}
            initialBody2Id={comparePair[1]}
          />
        )}

        {showSkyMap && (
          <EarthSkyMapModal
            isOpen={showSkyMap}
            onClose={() => setShowSkyMap(false)}
            initialCityId={skyMapCity}
          />
        )}
      </Suspense>

      {/* مودال دفترچه لاگ ۱۸ شهاب‌سنگ */}
      {showMeteorLog && (
        <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-4">
          <div className="sci-fi-cut w-full max-w-4xl max-h-[90vh] flex flex-col bg-slate-950/95 border border-purple-400/50 shadow-[0_0_60px_rgba(168,85,247,0.3)] p-4 sm:p-6">
            <div className="flex justify-between items-start border-b border-purple-500/25 pb-3 shrink-0">
              <div>
                <div className="flex items-center gap-2 text-[10px] sm:text-xs font-mono text-purple-400">
                  <BookOpen className="w-4 h-4" />
                  <span>DISCOVERY JOURNAL // {Object.keys(loggedMeteors).length} OF {METEOR_CATALOG.length} UNLOCKED</span>
                </div>
                <h2 className="text-lg sm:text-xl font-bold text-white mt-1">دفترچه رصد شهاب‌سنگ‌ها</h2>
              </div>
              <button
                onClick={() => { setShowMeteorLog(false); setSelectedMeteor(null); }}
                className="w-8 h-8 rounded-full bg-slate-900 border border-slate-700 text-slate-300 hover:text-white flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-3 flex gap-1.5 overflow-x-auto no-scrollbar shrink-0">
              {[
                { id: 'all', label: `همه (${METEOR_CATALOG.length})` },
                { id: 'common', label: 'معمولی (آبی)' },
                { id: 'rare', label: 'کمیاب (طلایی)' },
                { id: 'legendary', label: 'افسانه‌ای (بنفش)' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setMeteorFilter(tab.id as 'all' | MeteorRarity)}
                  className={`shrink-0 cosmic-btn px-3 py-1 text-[11px] rounded-lg border cursor-pointer ${
                    meteorFilter === tab.id
                      ? 'bg-purple-500/25 border-purple-400 text-purple-200 font-bold'
                      : 'bg-slate-900/70 border-slate-800 text-slate-400'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {selectedMeteor && (
              <div className="mt-3 p-3.5 rounded-xl bg-slate-900/95 border border-cyan-400/60 shadow-[0_0_25px_rgba(34,211,238,0.2)] text-xs space-y-2 shrink-0">
                <div className="flex justify-between items-center gap-2">
                  <h4 className="text-sm font-bold" style={{ color: selectedMeteor.color }}>
                    {selectedMeteor.name} ({selectedMeteor.speedInfo})
                  </h4>
                  <button
                    onClick={() => setSelectedMeteor(null)}
                    className="w-6 h-6 rounded-full bg-slate-800 text-slate-300 hover:text-white flex items-center justify-center cursor-pointer shrink-0"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
                <p className="text-slate-200 leading-6">{selectedMeteor.history}</p>
                <p className="text-purple-200 bg-purple-950/40 p-2 rounded-lg border border-purple-500/30 leading-5">
                  <strong>نکته علمی:</strong> {selectedMeteor.scientificFact}
                </p>
              </div>
            )}

            <div className="mt-3 flex-1 overflow-y-auto cosmic-scroll grid grid-cols-1 md:grid-cols-2 gap-3 pl-1">
              {filteredMeteors.map((m) => {
                const unlockedTime = loggedMeteors[m.id];
                const isUnlocked = Boolean(unlockedTime);
                const isLegend = m.rarity === 'legendary';
                const isRare = m.rarity === 'rare';
                const isSelectedCard = selectedMeteor?.id === m.id;

                return (
                  <div
                    key={m.id}
                    onClick={() => isUnlocked && setSelectedMeteor(m)}
                    className={`sci-fi-cut p-3.5 border transition-all ${
                      isUnlocked
                        ? isSelectedCard
                          ? 'bg-cyan-950/45 border-cyan-400 shadow-[0_0_20px_rgba(34,211,238,0.3)] cursor-pointer'
                          : isLegend
                          ? 'bg-purple-950/35 border-purple-400/70 cursor-pointer'
                          : isRare
                          ? 'bg-amber-950/25 border-amber-400/60 cursor-pointer'
                          : 'bg-slate-900/80 border-sky-500/50 cursor-pointer'
                        : 'bg-slate-950/60 border-slate-800/80 opacity-65'
                    }`}
                  >
                    <div className="flex justify-between items-start gap-2">
                      <div className="flex items-center gap-2">
                        {isUnlocked ? (
                          <Unlock className="w-4 h-4 shrink-0" style={{ color: m.color }} />
                        ) : (
                          <Lock className="w-4 h-4 text-slate-500 shrink-0" />
                        )}
                        <div>
                          <h3 className="text-sm font-bold text-white">
                            {isUnlocked ? m.name : 'جرم ناشناخته (قفل‌شده)'}
                          </h3>
                          <span className="text-[10px] font-mono text-slate-400">{isUnlocked ? m.en : 'SIGNAL NOT DETECTED'}</span>
                        </div>
                      </div>

                      <span
                        className="px-2 py-0.5 text-[10px] rounded font-bold border shrink-0"
                        style={{
                          color: m.color,
                          borderColor: `${m.color}66`,
                          backgroundColor: `${m.color}15`
                        }}
                      >
                        {m.rarityLabel}
                      </span>
                    </div>

                    {isUnlocked ? (
                      <div className="mt-2.5 pt-2 border-t border-slate-800/80 text-xs space-y-1">
                        <div className="flex items-center justify-between text-[11px] text-slate-400">
                          <span>خاستگاه: <strong className="text-slate-200">{m.origin}</strong></span>
                          <span className="flex items-center gap-1 font-mono text-emerald-400">
                            <Clock className="w-3 h-3" />
                            {unlockedTime}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-300 line-clamp-2 leading-5">{m.history}</p>
                      </div>
                    ) : (
                      <p className="mt-2.5 text-[11px] text-slate-500">
                        منتظر عبور این جرم از منظومه شمسی بمانید تا ثبت شود.
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* پنل تحلیل نظریه و پدیده فعال */}
      {selectedTheory && theoryAccuracy && (
        <aside className="sci-fi-cut fixed bottom-2.5 left-2.5 right-2.5 sm:left-auto sm:bottom-8 sm:right-8 sm:w-96 max-h-[44dvh] sm:max-h-[70vh] overflow-y-auto cosmic-scroll p-3.5 sm:p-5 bg-slate-950/94 backdrop-blur-2xl border border-amber-500/50 shadow-[0_0_45px_rgba(245,158,11,0.25)] z-30 transition-all duration-500 ease-out">
          <div className="flex justify-between items-start border-b border-amber-500/25 pb-2">
            <div>
              <span className="text-[9px] sm:text-[10px] font-mono text-amber-400">{selectedTheory.en}</span>
              <h2 className="text-base sm:text-lg font-bold text-white mt-0.5">{selectedTheory.title}</h2>
              <div className="mt-1 flex flex-wrap gap-1.5">
                <span className="px-2 py-0.5 text-[9px] sm:text-[10px] rounded bg-amber-500/15 text-amber-300 border border-amber-500/30">
                  {selectedTheory.tag}
                </span>
                <span className={`px-2 py-0.5 text-[9px] sm:text-[10px] rounded border flex items-center gap-1 ${theoryAccuracy.colorClass}`}>
                  <Cpu className="w-3 h-3" />
                  <span>{theoryAccuracy.label}</span>
                </span>
              </div>
            </div>
            <button
              onClick={() => { setActiveEvent('none'); setSelectedTheory(null); }}
              className="w-7 h-7 rounded-full bg-slate-900 border border-slate-700 text-slate-400 hover:text-white flex items-center justify-center cursor-pointer shrink-0"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="mt-2.5 space-y-2 text-[11px] sm:text-xs leading-5 sm:leading-6">
            <p className="text-slate-200">{selectedTheory.summary}</p>
            <div className="bg-slate-900/80 p-2.5 rounded-lg border border-slate-800">
              <div className="text-[10px] font-bold text-amber-400 mb-1 flex items-center gap-1">
                <Radio className="w-3 h-3" />
                <span>پیشینه رصدی و تاریخی:</span>
              </div>
              <p className="text-slate-300 text-[11px]">{selectedTheory.historicalRecord}</p>
            </div>
            <div className="bg-slate-900/80 p-2.5 rounded-lg border border-slate-800">
              <div className="text-[10px] font-bold text-cyan-400 mb-1">فیزیک و مکانیزم پدیده:</div>
              <p className="text-slate-300 text-[11px]">{selectedTheory.physicsBehind}</p>
            </div>
            <div className="bg-purple-950/30 p-2.5 rounded-lg border border-purple-500/30">
              <div className="text-[10px] font-bold text-purple-300 mb-1 flex items-center gap-1">
                <Lightbulb className="w-3 h-3" />
                <span>نکته تخصصی:</span>
              </div>
              <p className="text-purple-100 text-[11px]">{selectedTheory.nerdyFact}</p>
            </div>

            <button
              onClick={() => sendPromptToAgent(`درباره «${selectedTheory.title}» و فرمول‌ها یا شواهد رصدی آن بیشتر توضیح بده.`)}
              className="cosmic-btn sci-fi-cut w-full py-2 px-3 bg-gradient-to-r from-cyan-500/25 to-sky-500/20 border border-cyan-400/60 text-cyan-100 text-xs font-bold flex items-center justify-center gap-2 cursor-pointer"
            >
              <Bot className="w-3.5 h-3.5 text-cyan-300" />
              <span>گفتگو با AI درباره این پدیده</span>
            </button>
          </div>
        </aside>
      )}

      {/* هاب یکپارچه جرم انتخاب‌شده */}
      {selected && !selectedTheory && epistemicBadge && (
        <aside className="sci-fi-cut fixed bottom-2.5 left-2.5 right-2.5 sm:left-auto sm:bottom-8 sm:right-6 sm:w-84 max-h-[42dvh] sm:max-h-[70vh] overflow-y-auto cosmic-scroll p-3.5 sm:p-5 bg-slate-950/92 backdrop-blur-2xl border border-cyan-500/45 shadow-[0_0_45px_rgba(6,182,212,0.25)] z-30 transition-all duration-500 ease-out">
          <div className="flex justify-between items-start border-b border-cyan-500/20 pb-2">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-[9px] sm:text-[10px] font-mono text-cyan-400 tracking-wider">{selected.en}</span>
                <span className="px-1.5 py-0.5 text-[9px] rounded bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
                  {selected.type}
                </span>
              </div>
              <h2 className="text-base sm:text-xl font-bold text-white mt-0.5">{selected.name}</h2>
            </div>
            <button
              onClick={() => handleSelect(null)}
              className="w-7 h-7 rounded-full bg-slate-900/90 border border-slate-700 hover:border-red-400 text-slate-400 hover:text-red-400 flex items-center justify-center cursor-pointer shrink-0"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className={`mt-2 px-2 py-0.5 rounded-md border text-[9px] sm:text-[10px] font-bold flex items-center gap-1.5 ${epistemicBadge.colorClass}`}>
            <epistemicBadge.icon className="w-3 h-3 shrink-0" />
            <span className="truncate">{epistemicBadge.label}</span>
          </div>

          {selected.habitableStatus && (
            <div className="mt-1.5 px-2 py-1 rounded-md bg-emerald-950/50 border border-emerald-500/40 text-[10px] text-emerald-300 font-medium">
              🧬 {selected.habitableStatus}
            </div>
          )}

          {selected.id !== 'voyager1' && !selected.isWormhole && (
            <button
              onClick={() => setCoreCutaway(!coreCutaway)}
              className={`cosmic-btn sci-fi-cut w-full mt-2 py-1.5 px-3 text-[11px] sm:text-xs font-bold border flex items-center justify-center gap-1.5 cursor-pointer ${
                coreCutaway
                  ? 'bg-gradient-to-r from-orange-500/35 to-amber-500/30 border-orange-400 text-orange-100'
                  : 'bg-slate-900/90 border-orange-500/45 text-orange-300'
              }`}
            >
              <ScanLine className={`w-3.5 h-3.5 ${coreCutaway ? 'animate-pulse text-orange-300' : 'text-orange-400'}`} />
              <span>{coreCutaway ? 'بستن اسکن لایه‌های درونی' : 'اسکن سه‌بعدی لایه‌های درونی'}</span>
            </button>
          )}

          {coreCutaway && selectedLayers.length > 0 ? (
            <div className="mt-2 space-y-1.5 bg-slate-900/85 p-2 rounded-xl border border-orange-500/40">
              <div className="text-[9px] font-mono text-orange-400 font-bold">INTERNAL TOMOGRAPHY:</div>
              {selectedLayers.map((layer) => (
                <div key={layer.en} className="p-1.5 rounded-lg bg-slate-950/80 border border-slate-800 text-[10px]">
                  <div className="flex items-center justify-between gap-1">
                    <span className="font-bold flex items-center gap-1 text-white">
                      <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: layer.color }} />
                      <span>{layer.name}</span>
                    </span>
                    <span className="font-mono text-[9px] text-amber-300 shrink-0">{layer.temp}</span>
                  </div>
                  <p className="text-[9px] text-slate-400 mt-0.5 leading-4">{layer.composition}</p>
                </div>
              ))}
            </div>
          ) : (
            <>
              <p className="text-[11px] sm:text-xs text-slate-300 mt-2 leading-5 sm:leading-relaxed">{selected.shortDesc}</p>

              <div className="mt-2.5 grid grid-cols-2 gap-1.5 text-[11px]">
                <div className="bg-slate-900/75 p-1.5 sm:p-2 rounded-lg border border-slate-800/90">
                  <div className="text-[9px] sm:text-[10px] text-slate-400">{selected.stats.stat1Label}</div>
                  <div className="text-cyan-300 font-mono mt-0.5">{selected.stats.stat1Val}</div>
                </div>
                <div className="bg-slate-900/75 p-1.5 sm:p-2 rounded-lg border border-slate-800/90">
                  <div className="text-[9px] sm:text-[10px] text-slate-400">{selected.stats.stat2Label}</div>
                  <div className="text-cyan-300 font-mono mt-0.5">{selected.stats.stat2Val}</div>
                </div>
                <div className="bg-slate-900/75 p-1.5 sm:p-2 rounded-lg border border-slate-800/90">
                  <div className="text-[9px] sm:text-[10px] text-slate-400">{selected.stats.stat3Label}</div>
                  <div className="text-cyan-300 font-mono mt-0.5">{selected.stats.stat3Val}</div>
                </div>
                <div className="bg-slate-900/75 p-1.5 sm:p-2 rounded-lg border border-slate-800/90">
                  <div className="text-[9px] sm:text-[10px] text-slate-400">{selected.stats.stat4Label}</div>
                  <div className="text-cyan-300 font-mono mt-0.5">{selected.stats.stat4Val}</div>
                </div>
              </div>
            </>
          )}

          <div className="mt-2.5 flex flex-wrap gap-1.5">
            <button
              onClick={() => setShowFullModal(true)}
              className="cosmic-btn sci-fi-cut flex-1 py-1.5 px-2.5 bg-gradient-to-r from-cyan-500/25 to-sky-500/20 border border-cyan-400/60 text-cyan-100 text-[11px] font-bold flex items-center justify-center gap-1 cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5 text-cyan-300" />
              <span>پرونده علمی</span>
            </button>

            <button
              onClick={() => {
                setComparePair([selected.id, selected.id === 'earth' ? 'trappist1e' : 'earth']);
                setShowComparator(true);
              }}
              className="cosmic-btn sci-fi-cut py-1.5 px-2.5 bg-gradient-to-r from-amber-500/25 to-yellow-500/20 border border-amber-400/60 text-amber-100 text-[11px] font-bold flex items-center justify-center gap-1 cursor-pointer"
            >
              <Scale className="w-3.5 h-3.5 text-amber-300" />
              <span>مقایسه</span>
            </button>

            <button
              onClick={() => sendPromptToAgent(`تمام جزئیات علمی، ساختار و شگفتی‌های «${selected.name}» را برای من تحلیل کن.`)}
              className="cosmic-btn sci-fi-cut w-full sm:w-auto flex-1 py-1.5 px-2.5 bg-gradient-to-r from-purple-500/25 to-indigo-500/25 border border-purple-400/60 text-purple-100 text-[11px] font-bold flex items-center justify-center gap-1 cursor-pointer"
            >
              <Bot className="w-3.5 h-3.5 text-purple-300" />
              <span>تحلیل AI</span>
            </button>
          </div>
        </aside>
      )}

      {/* مودال دانشنامه کامل جرم آسمانی */}
      {selected && showFullModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-4">
          <div className="sci-fi-cut w-full max-w-2xl max-h-[88vh] overflow-y-auto cosmic-scroll bg-slate-950/95 border border-cyan-400/50 shadow-[0_0_60px_rgba(6,182,212,0.3)] p-4 sm:p-6">
            <div className="flex justify-between items-start border-b border-cyan-500/25 pb-3">
              <div>
                <div className="flex items-center gap-2 text-[10px] sm:text-xs font-mono text-cyan-400">
                  <Satellite className="w-4 h-4" />
                  <span>COSMIC DATABASE // {selected.en}</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-white mt-1">{selected.name}</h2>
              </div>
              <button
                onClick={() => setShowFullModal(false)}
                className="w-8 h-8 rounded-full bg-slate-900 border border-slate-700 text-slate-300 hover:text-white flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-4 space-y-4 text-sm leading-7 text-slate-200">
              <section className="bg-slate-900/60 p-3.5 rounded-xl border border-slate-800">
                <h3 className="text-xs font-bold text-cyan-400 mb-1.5 flex items-center gap-1.5">
                  <Rocket className="w-4 h-4" />
                  <span>معرفی و ویژگی‌های کلی</span>
                </h3>
                <p className="text-xs text-slate-300 leading-6">{selected.fullArticle.overview}</p>
              </section>

              <section className="bg-slate-900/60 p-3.5 rounded-xl border border-slate-800">
                <h3 className="text-xs font-bold text-amber-400 mb-1.5 flex items-center gap-1.5">
                  <Layers className="w-4 h-4" />
                  <span>ساختار درونی و اتمسفر</span>
                </h3>
                <p className="text-xs text-slate-300 leading-6">{selected.fullArticle.atmosphereAndStructure}</p>
              </section>

              <section className="bg-slate-900/60 p-3.5 rounded-xl border border-slate-800">
                <h3 className="text-xs font-bold text-purple-400 mb-1.5 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4" />
                  <span>حقایق شگفت‌انگیز و تاریخچه اکتشافات</span>
                </h3>
                <ul className="space-y-1.5 text-xs text-slate-300 list-disc list-inside">
                  {selected.fullArticle.explorationAndFacts.map((fact, idx) => (
                    <li key={idx} className="leading-6">{fact}</li>
                  ))}
                </ul>
              </section>
            </div>
          </div>
        </div>
      )}

      {/* دکمه، حباب پیش‌دستانه و پنجره دستیار ایجنتیک */}
      <div
        className={`fixed bottom-3 left-3 right-3 sm:right-auto sm:bottom-6 sm:left-6 z-40 flex flex-col items-end sm:items-start gap-2 pointer-events-none transition-opacity duration-700 ${
          isEntering ? 'opacity-0' : 'opacity-100'
        }`}
      >
        {/* حباب پیشنهاد هوشمند و پیش‌دستانه (Proactive Co-Pilot) */}
        {!chatOpen && proactiveBubble && (
          <div className="pointer-events-auto sci-fi-cut w-full sm:w-80 p-3 bg-slate-950/95 backdrop-blur-2xl border border-amber-400/70 shadow-[0_0_25px_rgba(251,191,36,0.3)] text-xs animate-fade-in">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-1.5 text-[10px] font-bold text-amber-300">
                <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                <span>پیشنهاد خلبان هوشمند</span>
              </div>
              <button
                onClick={() => setProactiveBubble(null)}
                className="w-5 h-5 rounded-full bg-slate-900 text-slate-400 hover:text-white flex items-center justify-center cursor-pointer"
              >
                <X className="w-3 h-3" />
              </button>
            </div>
            <p className="mt-1.5 text-[11px] text-slate-200 leading-5">{proactiveBubble.text}</p>
            <button
              onClick={() => sendPromptToAgent(proactiveBubble.followUpPrompt)}
              className="mt-2 w-full py-1 px-2.5 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/50 text-amber-200 text-[10px] font-bold cursor-pointer transition-colors"
            >
              بله، اجرا و بررسی کن ↖
            </button>
          </div>
        )}

        {!chatOpen ? (
          !(device.isMobile && (selected || selectedTheory || showTimeMachine)) && (
            <button
              onClick={() => {
                setProactiveBubble(null);
                if (device.isMobile) {
                  setSelected(null);
                  setSelectedTheory(null);
                  setShowTimeMachine(false);
                }
                setChatOpen(true);
              }}
              className="pointer-events-auto cosmic-btn sci-fi-cut flex items-center gap-2.5 sm:gap-3 px-3.5 sm:px-4 py-2.5 sm:py-3 bg-gradient-to-r from-slate-950/95 via-cyan-950/80 to-slate-950/95 backdrop-blur-2xl border border-cyan-400/60 shadow-[0_0_30px_rgba(34,211,238,0.28)] cursor-pointer"
            >
              <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-cyan-500/20 border border-cyan-400 flex items-center justify-center shrink-0">
                <Sparkles className="w-4 h-4 text-cyan-300 animate-pulse" />
              </div>
              <div className="text-right">
                <div className="text-xs font-bold text-white">دستیار هوش مصنوعی</div>
                <div className="text-[10px] text-cyan-300 truncate max-w-[150px] sm:max-w-[180px]">
                  {selected ? `تحلیل ${selected.name}` : 'خلبان هوشمند کیهان'}
                </div>
              </div>
            </button>
          )
        ) : (
          <div className="pointer-events-auto sci-fi-cut w-full sm:w-96 max-h-[65vh] sm:max-h-[70vh] flex flex-col bg-slate-950/95 backdrop-blur-2xl border border-cyan-500/45 shadow-[0_0_40px_rgba(6,182,212,0.3)] overflow-hidden">
            <div className="p-3 bg-cyan-950/50 border-b border-cyan-500/25 flex justify-between items-center shrink-0">
              <div className="flex items-center gap-2 min-w-0">
                <Bot className="w-4 h-4 text-cyan-400 shrink-0" />
                <span className="text-xs font-bold text-cyan-200 truncate font-scifi">
                  AI ASTRO-AGENT {selected ? `• ${selected.name}` : ''}
                </span>
              </div>
              <button onClick={() => setChatOpen(false)} className="w-6 h-6 rounded-full bg-slate-900 text-slate-400 hover:text-white flex items-center justify-center cursor-pointer">
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="flex-1 min-h-[180px] max-h-[42vh] p-3 overflow-y-auto cosmic-scroll space-y-2.5 text-xs">
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`p-2.5 rounded-lg leading-relaxed break-words ${
                    m.role === 'ai'
                      ? 'bg-slate-900/90 border border-slate-800 text-slate-200'
                      : 'bg-cyan-600/25 border border-cyan-500/30 text-cyan-100 mr-6'
                  }`}
                >
                  {m.actionTag && (
                    <div className="mb-1.5 inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-500/20 border border-emerald-400/40 text-[10px] text-emerald-300 font-bold">
                      <span>⚡ {m.actionTag}</span>
                    </div>
                  )}
                  <div className="whitespace-pre-line">{m.text}</div>
                </div>
              ))}
              {isAgentThinking && (
                <div className="p-2.5 rounded-lg bg-slate-900/70 border border-cyan-500/30 text-cyan-300 animate-pulse">
                  در حال تحلیل داده‌های اخترفیزیک و محاسبه مسیر...
                </div>
              )}
            </div>

            <div className="p-2.5 border-t border-slate-800 flex gap-2 shrink-0 bg-slate-950">
              <input
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder={selected ? `سوال درباره ${selected.name}...` : 'دستور خود را بنویسید...'}
                className="flex-1 min-w-0 bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-2 text-xs text-white focus:outline-none focus:border-cyan-400"
              />
              <button
                onClick={handleSend}
                disabled={isAgentThinking}
                className="cosmic-btn p-2 rounded-lg bg-cyan-500/20 border border-cyan-400/50 text-cyan-300 cursor-pointer shrink-0 disabled:opacity-50"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}