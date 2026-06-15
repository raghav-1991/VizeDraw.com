'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

// ─── Tuning ───────────────────────────────────────────────────────────────────
const PARTICLE_COUNT = 260;
const SHAPE_DEFS = [
  { type: 'oct', r: 0.90, x: -5.0, y:  2.2, z: -4, rotSpeed:  0.0028 },
  { type: 'ico', r: 0.70, x:  5.5, y: -1.5, z: -5, rotSpeed: -0.0020 },
  { type: 'oct', r: 0.55, x:  2.5, y:  3.5, z: -6, rotSpeed:  0.0040 },
  { type: 'ico', r: 0.45, x: -3.5, y: -2.8, z: -7, rotSpeed: -0.0030 },
  { type: 'oct', r: 0.35, x:  6.0, y:  1.0, z: -8, rotSpeed:  0.0050 },
  { type: 'ico', r: 0.42, x: -6.0, y:  3.2, z: -5, rotSpeed: -0.0038 },
  { type: 'oct', r: 0.28, x:  0.5, y: -4.0, z: -9, rotSpeed:  0.0060 },
] as const;

// ─── Component ────────────────────────────────────────────────────────────────
export default function HeroBg3D() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const parent = canvas.parentElement!;

    let W = parent.clientWidth  || window.innerWidth;
    let H = parent.clientHeight || window.innerHeight;

    // ── Renderer ──────────────────────────────────────────────────────────────
    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'low-power',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(W, H);
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    const scene  = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(58, W / H, 0.1, 80);
    camera.position.set(0, 0, 9);

    // ── Perspective grid (angled floor plane) ─────────────────────────────────
    const grid = new THREE.GridHelper(34, 34, 0x0f766e, 0x0f766e);
    (grid.material as THREE.Material).opacity     = 0.055;
    (grid.material as THREE.Material).transparent = true;
    grid.position.y   = -5;
    grid.rotation.x   =  0.18;
    scene.add(grid);

    // ── Large soft-glow nebula orbs (MeshBasicMaterial + custom geometry) ─────
    const nebulaDefs = [
      { color: 0x0f766e, x: -3, y: 1.5, z: -6, r: 2.8 },
      { color: 0x8B5CF6, x:  3, y: -1,  z: -8, r: 2.2 },
      { color: 0x6366f1, x:  0, y: 2.5, z: -10, r: 1.8 },
    ];
    nebulaDefs.forEach(({ color, x, y, z, r }) => {
      const geo = new THREE.SphereGeometry(r, 16, 16);
      const mat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.055, side: THREE.BackSide });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(x, y, z);
      scene.add(mesh);
    });

    // ── Wireframe polyhedra ───────────────────────────────────────────────────
    const shapeMeshes: { mesh: THREE.LineSegments; speed: number; floatOffset: number }[] = [];
    SHAPE_DEFS.forEach(({ type, r, x, y, z, rotSpeed }) => {
      const geo   = type === 'oct'
        ? new THREE.OctahedronGeometry(r)
        : new THREE.IcosahedronGeometry(r, 0);
      const edges = new THREE.EdgesGeometry(geo);
      const mat   = new THREE.LineBasicMaterial({
        color:       0x0f766e,
        transparent: true,
        opacity:     0.22,
      });
      const mesh = new THREE.LineSegments(edges, mat);
      mesh.position.set(x, y, z);
      scene.add(mesh);
      shapeMeshes.push({ mesh, speed: rotSpeed, floatOffset: Math.random() * Math.PI * 2 });
    });

    // ── Particle field ────────────────────────────────────────────────────────
    const positions = new Float32Array(PARTICLE_COUNT * 3);
    const colors    = new Float32Array(PARTICLE_COUNT * 3);

    const palette = [
      new THREE.Color(0x2dd4bf),   // teal
      new THREE.Color(0x0f766e),   // dark teal
      new THREE.Color(0x8B5CF6),   // purple
      new THREE.Color(0x6366f1),   // indigo
      new THREE.Color(0xffffff),   // white
      new THREE.Color(0x5eead4),   // light teal
    ];
    const weights = [0.25, 0.15, 0.15, 0.10, 0.25, 0.10]; // distribution

    function pickColor() {
      let r = Math.random(), acc = 0;
      for (let i = 0; i < weights.length; i++) {
        acc += weights[i];
        if (r <= acc) return palette[i];
      }
      return palette[0];
    }

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      positions[i * 3]     = (Math.random() - 0.5) * 22;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 18;
      positions[i * 3 + 2] = -2 - Math.random() * 10;
      const col = pickColor();
      colors[i * 3]     = col.r;
      colors[i * 3 + 1] = col.g;
      colors[i * 3 + 2] = col.b;
    }

    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    pGeo.setAttribute('color',    new THREE.BufferAttribute(colors,    3));

    const pMat = new THREE.PointsMaterial({
      size:         0.07,
      vertexColors: true,
      transparent:  true,
      opacity:      0.55,
      sizeAttenuation: true,
    });
    const particleMesh = new THREE.Points(pGeo, pMat);
    scene.add(particleMesh);

    // ── Constellation lines (static, pre-computed) ────────────────────────────
    // Connect 30 random pairs of close particles for a blueprint-network feel
    const linePoints: THREE.Vector3[] = [];
    const lineMat = new THREE.LineBasicMaterial({ color: 0x0f766e, transparent: true, opacity: 0.06 });

    for (let attempt = 0; attempt < 120; attempt++) {
      const a = Math.floor(Math.random() * PARTICLE_COUNT);
      const b = Math.floor(Math.random() * PARTICLE_COUNT);
      if (a === b) continue;
      const ax = positions[a * 3], ay = positions[a * 3 + 1], az = positions[a * 3 + 2];
      const bx = positions[b * 3], by = positions[b * 3 + 1], bz = positions[b * 3 + 2];
      const dist = Math.sqrt((ax-bx)**2 + (ay-by)**2 + (az-bz)**2);
      if (dist < 3.5 && linePoints.length < 60) {
        linePoints.push(new THREE.Vector3(ax, ay, az));
        linePoints.push(new THREE.Vector3(bx, by, bz));
      }
    }
    if (linePoints.length > 0) {
      const lGeo = new THREE.BufferGeometry().setFromPoints(linePoints);
      scene.add(new THREE.LineSegments(lGeo, lineMat));
    }

    // ── Mouse + scroll state ──────────────────────────────────────────────────
    const mouse       = { x: 0, y: 0 };
    const mouseTarget = { x: 0, y: 0 };
    let scrollY = 0;

    const onMouse = (e: MouseEvent) => {
      mouseTarget.x =  (e.clientX / W - 0.5) * 2;
      mouseTarget.y = -(e.clientY / H - 0.5) * 2;
    };
    const onScroll = () => { scrollY = window.scrollY; };
    const onResize = () => {
      W = parent.clientWidth  || window.innerWidth;
      H = parent.clientHeight || window.innerHeight;
      renderer.setSize(W, H);
      camera.aspect = W / H;
      camera.updateProjectionMatrix();
    };

    window.addEventListener('mousemove', onMouse,  { passive: true });
    window.addEventListener('scroll',    onScroll, { passive: true });
    window.addEventListener('resize',    onResize);

    // ── RAF + IntersectionObserver (pause when off-screen) ────────────────────
    let rafId = 0;
    let active = true;
    let t = 0;

    function tick(ts: number) {
      if (!active) return;
      rafId = requestAnimationFrame(tick);
      t = ts * 0.001;

      // Lerp mouse
      mouse.x += (mouseTarget.x - mouse.x) * 0.045;
      mouse.y += (mouseTarget.y - mouse.y) * 0.045;

      // Camera parallax — scroll pushes camera up (parallax out of hero)
      camera.position.x = mouse.x * 0.35;
      camera.position.y = mouse.y * 0.25 - scrollY * 0.0018;
      camera.position.z = 9 - scrollY * 0.002;
      camera.lookAt(0, -scrollY * 0.0006, 0);

      // Rotate + float wireframe shapes
      shapeMeshes.forEach(({ mesh, speed, floatOffset }) => {
        mesh.rotation.x += speed;
        mesh.rotation.y += speed * 1.4;
        mesh.position.y += Math.sin(t * 0.55 + floatOffset) * 0.0008;
      });

      // Particle drift (very subtle)
      const pos = pGeo.getAttribute('position') as THREE.BufferAttribute;
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        pos.setX(i, pos.getX(i) + Math.cos(t * 0.18 + i * 0.42) * 0.00025);
        pos.setY(i, pos.getY(i) + Math.sin(t * 0.14 + i * 0.55) * 0.00020);
      }
      pos.needsUpdate = true;

      renderer.render(scene, camera);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        active = entry.isIntersecting;
        if (active) rafId = requestAnimationFrame(tick);
        else        cancelAnimationFrame(rafId);
      },
      { threshold: 0.01 }
    );
    observer.observe(canvas);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('mousemove', onMouse);
      window.removeEventListener('scroll',    onScroll);
      window.removeEventListener('resize',    onResize);
      renderer.dispose();
      scene.clear();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 0 }}
    />
  );
}
