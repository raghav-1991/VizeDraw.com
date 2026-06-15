'use client';

/**
 * GlobalCanvas3D — Single WebGL Renderer, Multiple Scissored Scenes
 *
 * Architecture: one fixed <canvas> covers the viewport at z-index 1.
 * Each section that wants a micro-3D effect adds  data-3d="<key>"  to its
 * <section> element and elevates its HTML content to z-index 2.
 *
 * Every RAF tick the loop queries those elements, clips the renderer to each
 * element's visible bounds via setScissor / setViewport, then renders the
 * matching Three.js scene — all without ever switching WebGL contexts.
 *
 * Four named scenes:
 *   "category"  — three floating wireframe platonic solids (one per card column)
 *   "features"  — drifting teal/purple particle cloud + ghost grid
 *   "workflow"  — teal particle stream rising along the timeline spine
 *   "cta"       — mouse-magnetic animated wave plane
 */

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

// ─── Shared types ─────────────────────────────────────────────────────────────

/** Normalised mouse position: x/yN are in the range [−1, +1]. */
type Mouse = { xN: number; yN: number };

/** One 3D scene bound to a named HTML section. */
type SceneView = {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  /** Called once per frame for each visible instance. */
  update: (t: number, rect: DOMRect, mouse: Mouse, scrollPct: number) => void;
};

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

// ─── Scene 1: Category ────────────────────────────────────────────────────────
// Three wireframe platonic solids that float, rotate, and respond to mouse.
// Positions are computed dynamically so they always sit over the three card columns.

function makeCategoryScene(): SceneView {
  const scene  = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 50);
  camera.position.set(0, 0.4, 7);

  const geos: THREE.BufferGeometry[] = [
    new THREE.TorusKnotGeometry(0.52, 0.13, 64, 8),
    new THREE.IcosahedronGeometry(0.78, 0),
    new THREE.OctahedronGeometry(0.80),
  ];
  const colors = [0x0f766e, 0x2dd4bf, 0x8B5CF6];

  const meshes: THREE.Mesh[] = geos.map((geo, i) => {
    const mat  = new THREE.MeshBasicMaterial({
      color: colors[i], wireframe: true, transparent: true, opacity: 0.30,
    });
    const mesh = new THREE.Mesh(geo, mat);
    scene.add(mesh);
    return mesh;
  });

  let cx = 0, cy = 0.4;

  function update(t: number, rect: DOMRect, mouse: Mouse, _sp: number) {
    camera.aspect = rect.width / rect.height;
    camera.updateProjectionMatrix();

    // Place shapes at the visual centre of each card column
    const halfH = Math.tan(camera.fov * 0.5 * Math.PI / 180) * 7;
    const halfW = halfH * camera.aspect;
    const colX  = halfW * 0.60; // 2/3 of frustum half-width ≈ column centre

    meshes.forEach((m, i) => {
      const xBase = i === 0 ? -colX : i === 2 ? colX : 0;
      const phase = i * 2.1;
      m.position.set(xBase, Math.sin(t * 0.80 + phase) * 0.22, 0);
      m.rotation.y += 0.005 + i * 0.001;
      m.rotation.x += 0.002 - i * 0.0004;
    });

    // Subtle scene tilt driven by scroll
    scene.rotation.x = _sp * 0.10;

    // Camera parallax
    cx = lerp(cx, mouse.xN * 1.4, 0.04);
    cy = lerp(cy, mouse.yN * 0.7 + 0.4, 0.04);
    camera.position.x = cx;
    camera.position.y = cy;
    camera.lookAt(0, 0, 0);
  }

  return { scene, camera, update };
}

// ─── Scene 2: Features ───────────────────────────────────────────────────────
// Teal/purple/white particle cloud drifts slowly over a ghost grid.
// Camera sweeps gently downward as the section scrolls through.

function makeFeaturesScene(): SceneView {
  const scene  = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 80);
  camera.position.set(0, 2.5, 10);
  camera.lookAt(0, 0, 0);

  const COUNT = 130;
  const posArr   = new Float32Array(COUNT * 3);
  const colorArr = new Float32Array(COUNT * 3);
  const baseX    = new Float32Array(COUNT);
  const baseY    = new Float32Array(COUNT);

  const palette: THREE.Color[] = [
    new THREE.Color(0x2dd4bf),
    new THREE.Color(0x0f766e),
    new THREE.Color(0x8B5CF6),
    new THREE.Color(0x6366f1),
    new THREE.Color(0xffffff),
  ];
  const weights = [0.30, 0.20, 0.20, 0.15, 0.15];

  function pickColor(): THREE.Color {
    let r = Math.random(), acc = 0;
    for (let i = 0; i < weights.length; i++) {
      acc += weights[i];
      if (r <= acc) return palette[i];
    }
    return palette[0];
  }

  for (let i = 0; i < COUNT; i++) {
    const x = (Math.random() - 0.5) * 22;
    const y = (Math.random() - 0.5) * 12;
    const z = -3 - Math.random() * 8;
    baseX[i] = posArr[i * 3]     = x;
    baseY[i] = posArr[i * 3 + 1] = y;
    posArr[i * 3 + 2]             = z;
    const c = pickColor();
    colorArr[i * 3] = c.r; colorArr[i * 3 + 1] = c.g; colorArr[i * 3 + 2] = c.b;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(posArr,   3));
  geo.setAttribute('color',    new THREE.BufferAttribute(colorArr, 3));
  scene.add(new THREE.Points(geo, new THREE.PointsMaterial({
    size: 0.08, vertexColors: true, transparent: true,
    opacity: 0.42, sizeAttenuation: true, depthWrite: false,
  })));

  // Ghost perspective grid — gives the "technical blueprint" feel
  const grid = new THREE.GridHelper(34, 34, 0x0f766e, 0x0f766e);
  (grid.material as THREE.Material).transparent = true;
  (grid.material as THREE.Material).opacity     = 0.035;
  grid.position.y = -4.5;
  grid.rotation.x  =  0.14;
  scene.add(grid);

  let camXL = 0;

  function update(t: number, rect: DOMRect, mouse: Mouse, scrollPct: number) {
    camera.aspect = rect.width / rect.height;
    camera.updateProjectionMatrix();

    const pos = geo.getAttribute('position') as THREE.BufferAttribute;
    for (let i = 0; i < COUNT; i++) {
      pos.setX(i, baseX[i] + Math.cos(t * 0.11 + i * 0.44) * 0.45);
      pos.setY(i, baseY[i] + Math.sin(t * 0.09 + i * 0.31) * 0.35);
    }
    pos.needsUpdate = true;

    const targetY = 2.5 - scrollPct * 2.2;
    camera.position.y += (targetY - camera.position.y) * 0.04;
    camXL = lerp(camXL, mouse.xN * 3, 0.03);
    camera.position.x = camXL;
    camera.lookAt(0, 0, 0);
  }

  return { scene, camera, update };
}

// ─── Scene 3: Workflow ────────────────────────────────────────────────────────
// Teal particles flow upward along the left edge of the section, complementing
// the vertical timeline line.  Six pulsing anchor nodes mark the step positions.

function makeWorkflowScene(): SceneView {
  const scene  = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 40);
  camera.position.set(0, 0, 10);

  const COUNT = 115;
  const posArr = new Float32Array(COUNT * 3);
  const speeds = new Float32Array(COUNT);

  for (let i = 0; i < COUNT; i++) {
    posArr[i * 3]     = -5.5 + Math.random() * 1.8; // concentrated on left side
    posArr[i * 3 + 1] = -6   + Math.random() * 12;
    posArr[i * 3 + 2] = Math.random() * 1.0;
    speeds[i]         = 0.012 + Math.random() * 0.018;
  }

  const streamGeo = new THREE.BufferGeometry();
  streamGeo.setAttribute('position', new THREE.BufferAttribute(posArr, 3));
  scene.add(new THREE.Points(streamGeo, new THREE.PointsMaterial({
    color: 0x2dd4bf, size: 0.055, transparent: true, opacity: 0.52,
    sizeAttenuation: true, depthWrite: false,
  })));

  // Step anchor nodes — equally spaced across the section's vertical range
  const STEP_Y   = [-3.75, -2.25, -0.75, 0.75, 2.25, 3.75];
  const anchors: THREE.Mesh[] = STEP_Y.map((y) => {
    const mat  = new THREE.MeshBasicMaterial({ color: 0x2dd4bf, transparent: true, opacity: 0.65 });
    const mesh = new THREE.Mesh(new THREE.SphereGeometry(0.10, 8, 8), mat);
    mesh.position.set(-4.6, y, 0.4);
    scene.add(mesh);
    return mesh;
  });

  function update(t: number, rect: DOMRect, mouse: Mouse, scrollPct: number) {
    camera.aspect = rect.width / rect.height;
    camera.updateProjectionMatrix();

    const speedMult = 1 + scrollPct * 2.0;
    const pos       = streamGeo.getAttribute('position') as THREE.BufferAttribute;
    for (let i = 0; i < COUNT; i++) {
      const ny = pos.getY(i) + speeds[i] * speedMult;
      pos.setY(i, ny > 6 ? (-6 + Math.random() * 0.5) : ny);
    }
    pos.needsUpdate = true;

    anchors.forEach((mesh, i) => {
      (mesh.material as THREE.MeshBasicMaterial).opacity =
        0.40 + Math.sin(t * 2.2 + i * 1.05) * 0.38;
    });

    camera.position.x = lerp(camera.position.x, mouse.xN * 1.4, 0.03);
    camera.position.y = lerp(camera.position.y, mouse.yN * 0.7, 0.03);
    camera.lookAt(-4, 0, 0); // keep left-side timeline in view
  }

  return { scene, camera, update };
}

// ─── Scene 4: CTA — Magnetic Wave Plane ──────────────────────────────────────
// A tilted wire-frame plane with layered sine-wave vertex displacement.
// Moving the mouse creates a "magnetic" bump that rises under the cursor.

function makeCTAScene(): SceneView {
  const scene  = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 60);
  camera.position.set(0, 5.5, 9);
  camera.lookAt(0, 0, 0);

  const geo = new THREE.PlaneGeometry(28, 12, 38, 16);
  // Store base local Y positions (the plane's V-axis) before any wave
  const basePosAttr = geo.attributes.position as THREE.BufferAttribute;
  const baseY = new Float32Array(basePosAttr.count);
  for (let i = 0; i < basePosAttr.count; i++) {
    baseY[i] = basePosAttr.getY(i);
  }

  const waveMesh = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({
    color: 0x0f766e, wireframe: true, transparent: true, opacity: 0.17,
  }));
  waveMesh.rotation.x = -Math.PI * 0.40; // tilt plane toward the viewer
  scene.add(waveMesh);

  let mxL = 0, myL = 0;

  function update(t: number, rect: DOMRect, mouse: Mouse, scrollPct: number) {
    camera.aspect = rect.width / rect.height;
    camera.updateProjectionMatrix();

    // Map normalised mouse to approximate local plane coordinates
    mxL = lerp(mxL,  mouse.xN * 12,  0.06);
    myL = lerp(myL, -mouse.yN * 5,   0.06);

    const pos = geo.attributes.position as THREE.BufferAttribute;
    const N   = pos.count;

    for (let i = 0; i < N; i++) {
      const x   = pos.getX(i);
      const by  = baseY[i];

      // Three overlapping sine waves at different spatial frequencies and phases
      const w1  = Math.sin(x * 0.45 + t * 1.10) * 0.32;
      const w2  = Math.sin(by * 0.60 + t * 0.80) * 0.22;
      const w3  = Math.cos(x * 0.22 + by * 0.28 + t * 0.65) * 0.16;

      // Gaussian magnetic bump centred at lerped mouse position
      const dx  = x  - mxL;
      const dy  = by - myL;
      const mag = Math.exp(-(dx * dx + dy * dy) * 0.07) * 0.80;

      pos.setY(i, by + w1 + w2 + w3 + mag);
    }
    pos.needsUpdate = true;

    camera.position.z = lerp(camera.position.z, 9   - scrollPct * 1.5, 0.04);
    camera.position.y = lerp(camera.position.y, 5.5 - scrollPct * 0.9, 0.04);
    camera.lookAt(0, 0, 0);
  }

  return { scene, camera, update };
}

// ─── Scene registry ───────────────────────────────────────────────────────────

const FACTORIES: Record<string, () => SceneView> = {
  category: makeCategoryScene,
  features: makeFeaturesScene,
  workflow: makeWorkflowScene,
  cta:      makeCTAScene,
};

// ─── Component ────────────────────────────────────────────────────────────────

export default function GlobalCanvas3D() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // ── Single shared renderer ────────────────────────────────────────────────
    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha:     true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setScissorTest(true);
    renderer.autoClear = false; // we manage clearing manually once per frame

    // ── Lazy scene cache — scenes are only created when first encountered ─────
    const views = new Map<string, SceneView>();
    function getView(key: string): SceneView | undefined {
      if (!views.has(key) && FACTORIES[key]) {
        views.set(key, FACTORIES[key]());
      }
      return views.get(key);
    }

    // ── Shared input ──────────────────────────────────────────────────────────
    const mouse: Mouse = { xN: 0, yN: 0 };

    const onMouse = (e: MouseEvent) => {
      mouse.xN =  (e.clientX / window.innerWidth  - 0.5) * 2;
      mouse.yN = -(e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('mousemove', onMouse, { passive: true });

    const onResize = () => renderer.setSize(window.innerWidth, window.innerHeight);
    window.addEventListener('resize', onResize);

    // ── RAF loop ──────────────────────────────────────────────────────────────
    let rafId = 0;

    function tick(ts: number) {
      rafId = requestAnimationFrame(tick);
      if (!canvas) return; // TypeScript closure safety — const is non-null but the type is nullable
      const t = ts * 0.001;

      // Three.js setScissor / setViewport work in CSS pixels (dpr applied internally).
      const W = canvas.clientWidth;
      const H = canvas.clientHeight;

      // Clear the entire canvas to transparent once per frame
      renderer.setScissor(0, 0, W, H);
      renderer.setViewport(0, 0, W, H);
      renderer.clear();

      document.querySelectorAll<HTMLElement>('[data-3d]').forEach((el) => {
        const key = el.getAttribute('data-3d');
        if (!key) return;

        const rect = el.getBoundingClientRect();

        // Skip elements entirely outside the viewport
        if (rect.bottom < 0 || rect.top > H || rect.width <= 0 || rect.height <= 0) return;

        const view = getView(key);
        if (!view) return;

        // Scroll progress through this section (0 = just entered from bottom, 1 = exited at top)
        const scrollPct = Math.max(0, Math.min(1,
          (H - rect.top) / (H + rect.height),
        ));

        // Scissor: restrict rasterisation to the VISIBLE intersection with the viewport
        // (handles partially-scrolled sections at top or bottom of viewport)
        const visTop    = Math.max(rect.top,    0);
        const visBottom = Math.min(rect.bottom, H);
        const visLeft   = Math.max(rect.left,   0);
        const visRight  = Math.min(rect.right,  W);
        if (visBottom <= visTop || visRight <= visLeft) return;

        // WebGL y-origin is bottom-left, so flip the y axis
        renderer.setScissor(visLeft, H - visBottom, visRight - visLeft, visBottom - visTop);

        // Viewport covers the FULL element bounds so the camera projection is correct.
        // Three.js handles out-of-framebuffer pixels transparently alongside the scissor.
        renderer.setViewport(rect.left, H - rect.bottom, rect.width, rect.height);

        view.update(t, rect, mouse, scrollPct);
        renderer.render(view.scene, view.camera);
      });
    }

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMouse);
      window.removeEventListener('resize',    onResize);
      views.forEach(({ scene }) => scene.clear());
      renderer.dispose();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      /**
       * z-index: 1  — sits above all section backgrounds (z-index: auto / 0)
       *              but below all section content wrappers (z-index: 2).
       * pointer-events: none — HTML elements beneath/above remain fully interactive.
       */
      className="fixed inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 1 }}
    />
  );
}
