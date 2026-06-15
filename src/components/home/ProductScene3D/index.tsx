'use client';

import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { motion, AnimatePresence } from 'framer-motion';

// ─── Constants ────────────────────────────────────────────────────────────────

const SECTION_VH   = 420;
const SPARK_COUNT  = 220;   // warm orange background sparks
const GLOW_COUNT   = 90;    // teal foreground particles

// ─── Phase definitions ────────────────────────────────────────────────────────

interface Phase {
  id: number;
  label: string;
  title: string;
  body: string;
  cta?: boolean;
}

const PHASES: Phase[] = [
  { id: 0, label: '', title: '', body: '' },
  {
    id: 1,
    label: 'Intelligence',
    title: 'AI-Powered\nPrecision',
    body: 'Cutting-edge intelligence meets engineering excellence — delivering accuracy beyond human limits.',
  },
  {
    id: 2,
    label: 'Perception',
    title: 'Vision &\nIntelligence',
    body: 'Every drawing understood, analyzed, and verified with machine-level clarity and depth.',
  },
  {
    id: 3,
    label: 'Capability',
    title: 'Reach New\nCapabilities',
    body: 'Tools that extend what your team can accomplish — from automation to intelligent collaboration.',
  },
  {
    id: 4,
    label: 'Precision',
    title: 'Perfected in\nEvery Detail',
    body: 'No corner cut, no pixel misplaced. Enterprise-grade quality baked into every layer.',
  },
  {
    id: 5,
    label: 'Future',
    title: 'The Future\nof Drawing',
    body: 'Join the engineering teams building tomorrow — with tools that think as fast as they do.',
    cta: true,
  },
];

const THRESHOLDS = [0, 0.08, 0.30, 0.52, 0.72, 0.88];
function getPhase(p: number) {
  for (let i = THRESHOLDS.length - 1; i >= 0; i--) if (p >= THRESHOLDS[i]) return i;
  return 0;
}

// ─── Component ────────────────────────────────────────────────────────────────

export default function ProductScene3D() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const canvasRef  = useRef<HTMLCanvasElement>(null);

  // Three.js refs
  const rendererRef    = useRef<THREE.WebGLRenderer | null>(null);
  const cameraRef      = useRef<THREE.PerspectiveCamera | null>(null);
  const robotPlaneRef  = useRef<THREE.Mesh | null>(null);
  const bgLayerRef     = useRef<THREE.Mesh | null>(null);
  const sparkGeoRef    = useRef<THREE.BufferGeometry | null>(null);
  const glowGeoRef     = useRef<THREE.BufferGeometry | null>(null);
  const sparkMatRef    = useRef<THREE.PointsMaterial | null>(null);
  const glowMatRef     = useRef<THREE.PointsMaterial | null>(null);
  const eyeLightRef    = useRef<THREE.PointLight | null>(null);
  const tealLightRef   = useRef<THREE.PointLight | null>(null);
  const tlRef          = useRef<gsap.core.Timeline | null>(null);

  // GSAP-animated proxy (RAF reads this each frame)
  const proxy = useRef({
    camZ:        5.0,
    camY:        0.0,
    camX:        0.0,
    robotAlpha:  0.0,
    robotScale:  0.85,
    sparkAlpha:  0.0,
    glowAlpha:   0.0,
    eyeGlow:     0.0,
    bgOffset:    0.0,   // parallax Y shift for the bg layer
  });

  const scrollProg  = useRef(0);
  const targetProg  = useRef(0);
  const mouse       = useRef({ x: 0, y: 0 });
  const mouseTarget = useRef({ x: 0, y: 0 });
  const rafId       = useRef(0);
  const prevPhase   = useRef(-1);

  const [activePhase, setActivePhase] = useState(0);

  useEffect(() => {
    const canvas  = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;

    let W = window.innerWidth;
    let H = window.innerHeight;

    // ── Renderer ──────────────────────────────────────────────────────────────
    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(W, H);
    renderer.toneMapping        = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.4;
    renderer.outputColorSpace   = THREE.SRGBColorSpace;
    renderer.shadowMap.enabled  = true;
    rendererRef.current = renderer;

    // ── Scene & Camera ────────────────────────────────────────────────────────
    const scene  = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, W / H, 0.1, 100);
    camera.position.set(0, 0, 5);
    cameraRef.current = camera;

    // ── Lighting ──────────────────────────────────────────────────────────────
    scene.add(new THREE.AmbientLight(0x1a2a3a, 1.5));

    const keyLight = new THREE.DirectionalLight(0xaaccff, 2.5);
    keyLight.position.set(-2, 4, 5);
    scene.add(keyLight);

    // Blue eye glow — positioned near the robot's eyes on the image plane
    const eyeLight = new THREE.PointLight(0x00aaff, 0, 6);
    eyeLight.position.set(0.05, 0.28, 1.2);
    scene.add(eyeLight);
    eyeLightRef.current = eyeLight;

    // Teal fill from the left (orbiting)
    const tealLight = new THREE.PointLight(0x0f766e, 4, 16);
    tealLight.position.set(-4, 1, 3);
    scene.add(tealLight);
    tealLightRef.current = tealLight;

    // Purple rim from behind
    const purpleRim = new THREE.PointLight(0x8B5CF6, 2.5, 12);
    purpleRim.position.set(3, -1, -3);
    scene.add(purpleRim);

    // ── Robot image plane (main) ──────────────────────────────────────────────
    // Image ratio ≈ 3:2  (adjust planeW/planeH to match your actual image)
    const planeH = 3.0;
    const planeW = planeH * (3 / 2);

    const loader  = new THREE.TextureLoader();
    const texture = loader.load('/robot.jpg', (tex) => { tex.colorSpace = THREE.SRGBColorSpace; });

    const robotMat = new THREE.MeshStandardMaterial({
      map:         texture,
      roughness:   0.18,
      metalness:   0.28,
      transparent: true,
      opacity:     0,
    });
    const robotPlane = new THREE.Mesh(new THREE.PlaneGeometry(planeW, planeH), robotMat);
    scene.add(robotPlane);
    robotPlaneRef.current = robotPlane;

    // ── Background parallax layer (dark transparent plane behind robot) ───────
    // This moves SLOWER than the robot plane with mouse — enhances depth illusion
    const bgMat = new THREE.MeshBasicMaterial({
      color:       0x030b18,
      transparent: true,
      opacity:     0.55,
    });
    const bgLayer = new THREE.Mesh(new THREE.PlaneGeometry(planeW + 2, planeH + 2), bgMat);
    bgLayer.position.z = -0.25;
    scene.add(bgLayer);
    bgLayerRef.current = bgLayer;

    // ── Blue edge glow (outline halo behind the robot plane) ─────────────────
    const haloMat = new THREE.MeshBasicMaterial({
      color:       0x0055cc,
      transparent: true,
      opacity:     0,
    });
    const halo = new THREE.Mesh(new THREE.PlaneGeometry(planeW + 0.28, planeH + 0.28), haloMat);
    halo.position.z = -0.06;
    scene.add(halo);

    // ── Warm orange background sparks ─────────────────────────────────────────
    const sparkPos = new Float32Array(SPARK_COUNT * 3);
    const sparkVel = new Float32Array(SPARK_COUNT * 2); // x, y velocity
    for (let i = 0; i < SPARK_COUNT; i++) {
      sparkPos[i * 3]     = (Math.random() - 0.5) * 12;
      sparkPos[i * 3 + 1] = (Math.random() - 0.5) * 9;
      sparkPos[i * 3 + 2] = -2 - Math.random() * 4;
      sparkVel[i * 2]     = (Math.random() - 0.5) * 0.003;
      sparkVel[i * 2 + 1] = (Math.random() - 0.5) * 0.002;
    }
    const sparkGeo = new THREE.BufferGeometry();
    sparkGeo.setAttribute('position', new THREE.BufferAttribute(sparkPos, 3));
    sparkGeoRef.current = sparkGeo;
    const sparkMat = new THREE.PointsMaterial({ color: 0xff7733, size: 0.045, transparent: true, opacity: 0, sizeAttenuation: true });
    sparkMatRef.current = sparkMat;
    scene.add(new THREE.Points(sparkGeo, sparkMat));

    // ── Teal foreground particles (between camera and robot) ─────────────────
    const glowPos = new Float32Array(GLOW_COUNT * 3);
    for (let i = 0; i < GLOW_COUNT; i++) {
      glowPos[i * 3]     = (Math.random() - 0.5) * 7;
      glowPos[i * 3 + 1] = (Math.random() - 0.5) * 6;
      glowPos[i * 3 + 2] = 0.3 + Math.random() * 1.5;
    }
    const glowGeo = new THREE.BufferGeometry();
    glowGeo.setAttribute('position', new THREE.BufferAttribute(glowPos, 3));
    glowGeoRef.current = glowGeo;
    const glowMat = new THREE.PointsMaterial({ color: 0x2dd4bf, size: 0.028, transparent: true, opacity: 0, sizeAttenuation: true });
    glowMatRef.current = glowMat;
    scene.add(new THREE.Points(glowGeo, glowMat));

    // ── GSAP paused timeline — scrubbed by scroll progress ────────────────────
    const p = proxy.current;
    const tl = gsap.timeline({ paused: true });

    // 0.00→0.12: Robot image fades in + camera approaches
    tl.to(p, { robotAlpha: 1, robotScale: 1, sparkAlpha: 0.55, glowAlpha: 0.40, camZ: 4.5, duration: 0.12, ease: 'power2.out' }, 0);

    // 0.12→0.30: Phase 1 — full body settle, eye glow pulses on
    tl.to(p, { camZ: 4.0, eyeGlow: 2.5, sparkAlpha: 0.70, duration: 0.18, ease: 'power1.inOut' }, 0.12);

    // 0.30→0.52: Phase 2 — zoom to face & glowing eyes
    tl.to(p, { camZ: 1.9, camY: 0.42, eyeGlow: 6.5, sparkAlpha: 0.40, glowAlpha: 0.65, duration: 0.22, ease: 'power2.inOut' }, 0.30);

    // 0.52→0.72: Phase 3 — pan right to the raised hand
    tl.to(p, { camZ: 2.4, camY: 0.15, camX: 0.85, eyeGlow: 2.0, sparkAlpha: 0.75, duration: 0.20, ease: 'power1.inOut' }, 0.52);

    // 0.72→0.88: Phase 4 — body/chest detail, center
    tl.to(p, { camZ: 2.2, camY: -0.30, camX: 0, sparkAlpha: 0.55, duration: 0.16, ease: 'power1.inOut' }, 0.72);

    // 0.88→1.00: Phase 5 — full pullback + particle bloom
    tl.to(p, { camZ: 5.2, camY: 0, camX: 0, eyeGlow: 3.5, sparkAlpha: 0.85, glowAlpha: 0.55, duration: 0.12, ease: 'power2.out' }, 0.88);

    tlRef.current = tl;

    // ── Event handlers ────────────────────────────────────────────────────────
    const onScroll = () => {
      const rect      = section.getBoundingClientRect();
      const scrollable = section.offsetHeight - window.innerHeight;
      targetProg.current = Math.max(0, Math.min(1, -rect.top / scrollable));
    };

    const onMouse = (e: MouseEvent) => {
      mouseTarget.current.x = (e.clientX / window.innerWidth  - 0.5) * 2;
      mouseTarget.current.y = -(e.clientY / window.innerHeight - 0.5) * 2;
    };

    const onResize = () => {
      W = window.innerWidth; H = window.innerHeight;
      renderer.setSize(W, H);
      camera.aspect = W / H;
      camera.updateProjectionMatrix();
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('mousemove', onMouse, { passive: true });
    window.addEventListener('resize', onResize);

    // ── RAF loop ──────────────────────────────────────────────────────────────
    let t = 0;

    function tick(ts: number) {
      rafId.current = requestAnimationFrame(tick);
      t = ts * 0.001;

      // Smooth-lerp scroll progress
      const lerped = scrollProg.current + (targetProg.current - scrollProg.current) * 0.055;
      scrollProg.current = lerped;
      if (tlRef.current) tlRef.current.progress(lerped);

      // Phase detection
      const phase = getPhase(lerped);
      if (phase !== prevPhase.current) {
        prevPhase.current = phase;
        setActivePhase(phase);
      }

      // Lerp mouse (smooth lag)
      const m  = mouse.current;
      const mt = mouseTarget.current;
      m.x += (mt.x - m.x) * 0.04;
      m.y += (mt.y - m.y) * 0.04;

      // ── Robot plane — 3D tilt parallax (the "3D card" effect) ──────────────
      const rp = robotPlaneRef.current;
      if (rp) {
        // Tilt the plane based on mouse position
        rp.rotation.y = m.x * 0.22;   // left-right tilt
        rp.rotation.x = -m.y * 0.14;  // up-down tilt
        // Subtle organic float
        rp.position.y = Math.sin(t * 0.8) * 0.025;
        // GSAP controls scale + opacity
        rp.scale.setScalar(p.robotScale);
        (rp.material as THREE.MeshStandardMaterial).opacity = p.robotAlpha;
      }

      // ── Background layer moves at HALF the speed (depth parallax) ──────────
      const bg = bgLayerRef.current;
      if (bg) {
        bg.rotation.y = m.x * 0.10;
        bg.rotation.x = -m.y * 0.06;
        bg.position.y = Math.sin(t * 0.8) * 0.012;
      }

      // Halo opacity
      (halo.material as THREE.MeshBasicMaterial).opacity = p.robotAlpha * 0.14;
      halo.rotation.y = m.x * 0.22;
      halo.rotation.x = -m.y * 0.14;
      halo.position.y = rp ? rp.position.y : 0;

      // ── Animate warm sparks (drifting background embers) ──────────────────
      if (sparkGeoRef.current && sparkMatRef.current) {
        sparkMatRef.current.opacity = p.sparkAlpha * 0.48;
        const pos = sparkGeoRef.current.getAttribute('position') as THREE.BufferAttribute;
        for (let i = 0; i < SPARK_COUNT; i++) {
          // Drift + subtle sine wobble
          pos.setX(i, pos.getX(i) + sparkVel[i * 2] + Math.sin(t * 0.5 + i) * 0.0006);
          pos.setY(i, pos.getY(i) + sparkVel[i * 2 + 1] + 0.0008);
          // Wrap-around bounds
          if (pos.getY(i) >  4.5) pos.setY(i, -4.5);
          if (pos.getX(i) >  6.0) pos.setX(i, -6.0);
          if (pos.getX(i) < -6.0) pos.setX(i,  6.0);
        }
        pos.needsUpdate = true;
      }

      // ── Animate teal foreground glow particles ────────────────────────────
      if (glowGeoRef.current && glowMatRef.current) {
        glowMatRef.current.opacity = p.glowAlpha * 0.70;
        const pos = glowGeoRef.current.getAttribute('position') as THREE.BufferAttribute;
        for (let i = 0; i < GLOW_COUNT; i++) {
          pos.setX(i, pos.getX(i) + Math.sin(t * 0.4 + i * 0.5) * 0.0009);
          pos.setY(i, pos.getY(i) + 0.0007 + Math.cos(t * 0.35 + i) * 0.0006);
          if (pos.getY(i) > 3.0) pos.setY(i, -3.0);
        }
        pos.needsUpdate = true;
      }

      // ── Eye glow light — flicker effect for realism ───────────────────────
      if (eyeLightRef.current) {
        eyeLightRef.current.intensity = p.eyeGlow * (1 + Math.sin(t * 4.5) * 0.12);
      }

      // ── Camera — GSAP base + mouse parallax ──────────────────────────────
      camera.position.set(
        p.camX + m.x * 0.14,
        p.camY + m.y * 0.11,
        p.camZ
      );
      camera.lookAt(p.camX * 0.35, p.camY * 0.40, 0);

      // Orbiting fill lights for cinematic sheen
      if (tealLightRef.current) {
        tealLightRef.current.position.set(Math.cos(t * 0.32) * 5, 1.5, Math.sin(t * 0.32) * 5);
      }
      purpleRim.position.set(Math.cos(t * 0.32 + Math.PI) * 4, -1, Math.sin(t * 0.32 + Math.PI) * 4);

      renderer.render(scene, camera);
    }

    rafId.current = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId.current);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('mousemove', onMouse);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      scene.clear();
      gsap.killTweensOf(proxy.current);
    };
  }, []);

  // ─── JSX ──────────────────────────────────────────────────────────────────

  const phase    = PHASES[activePhase] ?? PHASES[0];
  const showText = activePhase > 0;

  return (
    <section
      ref={sectionRef}
      className="relative"
      style={{ height: `${SECTION_VH}vh` }}
      aria-label="AI-powered product showcase"
    >
      {/* ── Sticky viewport ────────────────────────────────────────────────── */}
      <div className="sticky top-0 h-screen w-full overflow-hidden">

        {/* Three.js canvas */}
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

        {/* Blue eye-glow overlay (adds cinematic cyan bloom to the eyes area) */}
        <div
          className="absolute pointer-events-none"
          style={{
            left: '53%',
            top: '38%',
            transform: 'translate(-50%, -50%)',
            width: 160,
            height: 80,
            background: 'radial-gradient(ellipse, rgba(0,170,255,0.18) 0%, transparent 70%)',
            borderRadius: '50%',
            filter: 'blur(8px)',
            opacity: activePhase >= 2 && activePhase <= 3 ? 1 : 0,
            transition: 'opacity 0.6s ease',
          }}
        />

        {/* ── Animated text overlay ─────────────────────────────────────────── */}
        <AnimatePresence mode="wait">
          {showText && (
            <motion.div
              key={activePhase}
              className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1,  y:  0 }}
              exit={{   opacity: 0,  y: -16 }}
              transition={{ duration: 0.55, ease: [0.22, 0.61, 0.36, 1] }}
            >
              <div className="w-full max-w-2xl mx-auto px-8 text-center">
                <div className="flex flex-col items-center gap-5">

                  <motion.span
                    className="section-label"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.08, duration: 0.42 }}
                  >
                    {phase.label}
                  </motion.span>

                  <motion.h2
                    className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.06]"
                    style={{ whiteSpace: 'pre-line' }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y:  0 }}
                    transition={{ delay: 0.13, duration: 0.50 }}
                  >
                    {phase.title}
                  </motion.h2>

                  <motion.p
                    className="text-base lg:text-lg leading-relaxed max-w-md"
                    style={{ color: 'rgba(255,255,255,0.55)' }}
                    initial={{ opacity: 0, y: 13 }}
                    animate={{ opacity: 1, y:  0 }}
                    transition={{ delay: 0.20, duration: 0.45 }}
                  >
                    {phase.body}
                  </motion.p>

                  {phase.cta && (
                    <motion.div
                      className="pointer-events-auto"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y:  0 }}
                      transition={{ delay: 0.28, duration: 0.45 }}
                    >
                      <a href="#" className="btn-primary">Get Started Free</a>
                    </motion.div>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Phase progress pills ─────────────────────────────────────────── */}
        <div className="absolute right-6 lg:right-10 top-1/2 -translate-y-1/2 flex flex-col items-center gap-2.5 pointer-events-none">
          {PHASES.slice(1).map((ph) => (
            <div
              key={ph.id}
              className="transition-all duration-500 rounded-full"
              style={{
                width:      4,
                height:     activePhase === ph.id ? 28 : 4,
                background: activePhase === ph.id
                  ? 'rgba(45,212,191,0.92)'
                  : 'rgba(255,255,255,0.18)',
              }}
            />
          ))}
        </div>

        {/* ── Scroll-to-explore hint ─────────────────────────────────────── */}
        <AnimatePresence>
          {activePhase === 0 && (
            <motion.div
              className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{   opacity: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              <span
                className="text-[10px] font-semibold tracking-[0.22em] uppercase"
                style={{ color: 'rgba(255,255,255,0.28)' }}
              >
                Scroll to explore
              </span>
              <motion.div
                className="w-px h-8 origin-top"
                style={{ background: 'linear-gradient(to bottom, rgba(45,212,191,0.65), transparent)' }}
                animate={{ scaleY: [0, 1, 0] }}
                transition={{ repeat: Infinity, duration: 1.65, ease: 'easeInOut' }}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Ambient teal glow behind scene ────────────────────────────── */}
        <div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
          style={{
            width:        700,
            height:       700,
            background:   'radial-gradient(circle, rgba(15,118,110,0.08) 0%, transparent 70%)',
            borderRadius: '50%',
          }}
        />
      </div>
    </section>
  );
}
