'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';

// ─── Scene constants ──────────────────────────────────────────────────────────
const SPARKLE_COUNT = 130;   // blue teal sparkles rising around robot
const STAR_COUNT    = 50;    // white twinkle stars scattered in depth

export default function HeroRobot3D() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    let W = mount.clientWidth  || 600;
    let H = mount.clientHeight || 680;

    // ── Canvas ────────────────────────────────────────────────────────────────
    const canvas = document.createElement('canvas');
    canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;';
    mount.appendChild(canvas);

    // ── Renderer ──────────────────────────────────────────────────────────────
    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(W, H);
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    // ── Scene & Camera ────────────────────────────────────────────────────────
    const scene  = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(44, W / H, 0.1, 50);
    camera.position.set(0, 0, 5);

    // ── Lights (affect particles/glow; robot uses MeshBasicMaterial) ──────────
    scene.add(new THREE.AmbientLight(0xffffff, 0.6));

    const blueKey = new THREE.PointLight(0x2196f3, 4, 8);
    blueKey.position.set(0, 0.6, 2.5);
    scene.add(blueKey);

    const tealFill = new THREE.PointLight(0x0f766e, 3, 12);
    tealFill.position.set(-3, 1, 2);
    scene.add(tealFill);

    const whiteRim = new THREE.PointLight(0xffffff, 2, 10);
    whiteRim.position.set(2, 2, -1);
    scene.add(whiteRim);

    // ── Robot PNG plane ───────────────────────────────────────────────────────
    // Image is ~1:1 square. MeshBasicMaterial preserves the pre-rendered look
    // and respects the PNG alpha channel perfectly.
    const robotTex = new THREE.TextureLoader().load('/robot-hero.png', (tex) => {
      tex.colorSpace = THREE.SRGBColorSpace;
    });

    const PLANE = 3.4; // scene units
    const robotMat = new THREE.MeshBasicMaterial({
      map:         robotTex,
      transparent: true,
      alphaTest:   0.01,   // discard fully-transparent background pixels
      side:        THREE.FrontSide,
      depthWrite:  false,
    });
    const robotPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(PLANE, PLANE),
      robotMat,
    );
    scene.add(robotPlane);

    // ── Soft drop shadow blob ─────────────────────────────────────────────────
    const shadowMat = new THREE.MeshBasicMaterial({
      color:       0x000055,
      transparent: true,
      opacity:     0,
      depthWrite:  false,
    });
    const shadow = new THREE.Mesh(new THREE.CircleGeometry(0.95, 40), shadowMat);
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.set(0, -1.85, -0.3);
    scene.add(shadow);

    // ── Face screen glow (small glowing disc at screen position) ─────────────
    const faceGlowMat = new THREE.MeshBasicMaterial({
      color:       0x00aaff,
      transparent: true,
      opacity:     0,
      depthWrite:  false,
      blending:    THREE.AdditiveBlending,
    });
    const faceGlow = new THREE.Mesh(new THREE.CircleGeometry(0.5, 32), faceGlowMat);
    faceGlow.position.set(0, 0.38, 0.05);
    scene.add(faceGlow);

    // ── Orbiting teal ring (horizontal) ──────────────────────────────────────
    const ring1Mat = new THREE.MeshBasicMaterial({
      color: 0x0f766e, transparent: true, opacity: 0, depthWrite: false,
    });
    const ring1 = new THREE.Mesh(new THREE.TorusGeometry(2.0, 0.007, 8, 90), ring1Mat);
    ring1.rotation.x = Math.PI / 2;
    scene.add(ring1);

    // ── Second ring (tilted) ──────────────────────────────────────────────────
    const ring2Mat = new THREE.MeshBasicMaterial({
      color: 0x2dd4bf, transparent: true, opacity: 0, depthWrite: false,
    });
    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(2.4, 0.005, 8, 90), ring2Mat);
    ring2.rotation.set(Math.PI / 3, 0, Math.PI / 5);
    scene.add(ring2);

    // ── Blue/teal sparkle particles (rising aura) ─────────────────────────────
    const spkPos   = new Float32Array(SPARKLE_COUNT * 3);
    const spkSpeed = new Float32Array(SPARKLE_COUNT);
    for (let i = 0; i < SPARKLE_COUNT; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = 0.4 + Math.random() * 2.2;
      spkPos[i * 3]     = Math.cos(a) * r;
      spkPos[i * 3 + 1] = -2.2 + Math.random() * 4.4;
      spkPos[i * 3 + 2] = -0.8 + Math.random() * 1.2;
      spkSpeed[i] = 0.35 + Math.random() * 0.75;
    }
    const spkGeo = new THREE.BufferGeometry();
    spkGeo.setAttribute('position', new THREE.BufferAttribute(spkPos, 3));
    const spkMat = new THREE.PointsMaterial({
      color: 0x2dd4bf, size: 0.024, transparent: true,
      opacity: 0, sizeAttenuation: true, depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    scene.add(new THREE.Points(spkGeo, spkMat));

    // ── White twinkle stars (depth) ───────────────────────────────────────────
    const starPos = new Float32Array(STAR_COUNT * 3);
    for (let i = 0; i < STAR_COUNT; i++) {
      starPos[i * 3]     = (Math.random() - 0.5) * 8;
      starPos[i * 3 + 1] = (Math.random() - 0.5) * 7;
      starPos[i * 3 + 2] = -1 - Math.random() * 3;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    const starMat = new THREE.PointsMaterial({
      color: 0xffffff, size: 0.04, transparent: true,
      opacity: 0, sizeAttenuation: true, depthWrite: false,
    });
    scene.add(new THREE.Points(starGeo, starMat));

    // ── GSAP entrance (all on one plain object — zero React re-renders) ───────
    const g = {
      y:           -1.6,
      scale:        0.65,
      opacity:      0,
      faceGlow:     0,
      sparkAlpha:   0,
      starAlpha:    0,
      shadowAlpha:  0,
      ringAlpha:    0,
    };
    gsap.to(g, {
      y:           0,
      scale:        1,
      opacity:      1,
      faceGlow:     0.38,
      sparkAlpha:   0.70,
      starAlpha:    0.45,
      shadowAlpha:  0.28,
      ringAlpha:    0.38,
      duration:     1.9,
      ease:         'power3.out',
      delay:        0.30,
    });

    // ── Mouse tracking (relative to column div) ───────────────────────────────
    const mouse       = { x: 0, y: 0 };
    const mouseTarget = { x: 0, y: 0 };

    const onMouse = (e: MouseEvent) => {
      const r = mount.getBoundingClientRect();
      mouseTarget.x =  ((e.clientX - r.left) / W - 0.5) * 2;
      mouseTarget.y = -(((e.clientY - r.top)  / H) - 0.5) * 2;
    };
    window.addEventListener('mousemove', onMouse, { passive: true });

    // ── Scroll tracking ───────────────────────────────────────────────────────
    let scrollY = 0;
    const section = mount.closest('section') as HTMLElement | null;
    const onScroll = () => { scrollY = window.scrollY; };
    window.addEventListener('scroll', onScroll, { passive: true });

    // ── ResizeObserver ────────────────────────────────────────────────────────
    const ro = new ResizeObserver(() => {
      W = mount.clientWidth  || 600;
      H = mount.clientHeight || 680;
      renderer.setSize(W, H);
      camera.aspect = W / H;
      camera.updateProjectionMatrix();
    });
    ro.observe(mount);

    // ── RAF loop ──────────────────────────────────────────────────────────────
    let rafId = 0;
    let t     = 0;

    function tick(ts: number) {
      rafId = requestAnimationFrame(tick);
      t     = ts * 0.001;

      // Scroll normalised 0→1 over the hero section height
      const sH       = section?.offsetHeight ?? window.innerHeight;
      const scrollPg  = Math.max(0, Math.min(1, scrollY / sH));

      // Mouse lerp
      mouse.x += (mouseTarget.x - mouse.x) * 0.04;
      mouse.y += (mouseTarget.y - mouse.y) * 0.04;

      // ── Robot: 3D card tilt + bounce + gentle sway ───────────────────────
      robotPlane.rotation.y  =  mouse.x * 0.20;
      robotPlane.rotation.x  = -mouse.y * 0.12;
      // Bounce: vertical sine + slight horizontal sway (personality!)
      const bounce           = Math.sin(t * 1.25) * 0.075;
      const sway             = Math.sin(t * 0.75) * 0.025;
      robotPlane.position.y  = g.y + bounce + scrollPg * 1.3;
      robotPlane.position.x  = sway;
      robotPlane.scale.setScalar(g.scale * (1 - scrollPg * 0.10));
      robotMat.opacity        = g.opacity * (1 - scrollPg * 0.55);

      // ── Shadow blob: squash/stretch in sync with bounce ──────────────────
      // When robot is up → shadow shrinks; when down → shadow grows
      const shadowScale       = 1 - bounce * 0.6;
      shadow.scale.set(shadowScale, 1, shadowScale);
      shadow.position.y       = -1.85 + scrollPg * 0.6;
      shadowMat.opacity        = g.shadowAlpha * (1 - scrollPg * 0.5);

      // ── Face screen glow: breathing rhythm ───────────────────────────────
      const breathe           = 0.75 + Math.sin(t * 2.6) * 0.25;
      faceGlow.position.y     = robotPlane.position.y + 0.38;
      faceGlow.position.x     = sway;
      faceGlowMat.opacity      = g.faceGlow * breathe;
      // Blue key light tracks the face
      blueKey.position.y      = robotPlane.position.y + 0.6;
      blueKey.intensity        = 4 * breathe * g.faceGlow * 3;

      // ── Orbiting rings ────────────────────────────────────────────────────
      const rA                = g.ringAlpha * (1 - scrollPg * 0.45);
      ring1Mat.opacity         = rA;
      ring2Mat.opacity         = rA * 0.55;
      ring1.rotation.y         = t * 0.55;
      ring2.rotation.y         = -t * 0.35;
      ring2.rotation.x         = Math.PI / 3 + Math.sin(t * 0.2) * 0.15;

      // ── Sparkle particles: rise and reset ────────────────────────────────
      spkMat.opacity           = g.sparkAlpha * (1 - scrollPg * 0.5);
      const sp                 = spkGeo.getAttribute('position') as THREE.BufferAttribute;
      for (let i = 0; i < SPARKLE_COUNT; i++) {
        sp.setY(i, sp.getY(i) + spkSpeed[i] * 0.0022);
        if (sp.getY(i) > 2.4) {
          const a = Math.random() * Math.PI * 2;
          const r = 0.4 + Math.random() * 2.2;
          sp.setX(i, Math.cos(a) * r);
          sp.setY(i, -2.0 + Math.random() * 0.2);
          sp.setZ(i, -0.8 + Math.random() * 1.2);
        }
      }
      sp.needsUpdate = true;

      // ── White stars: gentle twinkle (size flicker via opacity) ───────────
      starMat.opacity          = g.starAlpha * (0.6 + Math.sin(t * 1.8) * 0.4) * (1 - scrollPg * 0.4);

      // ── Camera scroll parallax + mouse offset ────────────────────────────
      camera.position.x        =  mouse.x * 0.12;
      camera.position.y        =  mouse.y * 0.10 - scrollPg * 0.40;
      camera.position.z        =  5 + scrollPg * 0.65;
      camera.lookAt(0, -scrollPg * 0.15, 0);

      // Orbiting teal fill for environmental sheen
      tealFill.position.set(
        Math.cos(t * 0.38) * 4, 1.5,
        Math.sin(t * 0.38) * 4,
      );

      renderer.render(scene, camera);
    }

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener('mousemove', onMouse);
      window.removeEventListener('scroll',    onScroll);
      mount.removeChild(canvas);
      renderer.dispose();
      scene.clear();
      gsap.killTweensOf(g);
    };
  }, []);

  return <div ref={mountRef} className="absolute inset-0" />;
}
