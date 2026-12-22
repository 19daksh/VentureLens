import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

interface Hero3DProps {
  className?: string;
}

const _dummy = new THREE.Object3D();

function detectSoftwareGl(): boolean {
  try {
    const probeCanvas = document.createElement('canvas');
    const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function createSoftDiscTexture(innerColor: string, midColor: string): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    grad.addColorStop(0, innerColor);
    grad.addColorStop(0.35, midColor);
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createEmblemArmGeometry(): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(-0.11, -0.58);
  shape.lineTo(0.11, -0.58);
  shape.lineTo(0.14, 0.58);
  shape.lineTo(-0.14, 0.58);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.14,
    bevelEnabled: true,
    bevelThickness: 0.035,
    bevelSize: 0.025,
    bevelSegments: 3,
  });
  geo.center();
  return geo;
}

export const Hero3DVisualization: React.FC<Hero3DProps> = ({ className = '' }) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const [webGlAvailable, setWebGlAvailable] = useState(true);
  const [isLoaded, setIsLoaded] = useState(false);
  const [contextLost, setContextLost] = useState(false);

  // Subtle parallax offset refs applied directly to floating glass panels via DOM transform (zero React re-renders per mouse move)
  const panelTopRef = useRef<HTMLDivElement>(null);
  const panelMidRef = useRef<HTMLDivElement>(null);
  const panelBottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    const rootEl = rootRef.current;
    if (!container || !rootEl) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isSoftwareGl = detectSoftwareGl();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebGlAvailable(false);
      return;
    }

    const width = container.clientWidth || 520;
    const height = container.clientHeight || 520;

    renderer.setSize(width, height);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setClearColor(0x000000, 0);

    container.appendChild(renderer.domElement);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setContextLost(true);
    };
    const handleContextRestored = () => {
      setContextLost(false);
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored);

    // Scene & Camera
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.25, 7.6);

    // Procedural Studio Environment Reflection
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envRT = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envRT.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    // Balanced 3-Point + Atmospheric Lighting Rig
    const hemiLight = new THREE.HemisphereLight(0xa5b4fc, 0x1e1b4b, 1.0);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xe0e7ff, 1.8);
    keyLight.position.set(4, 5, 6);
    scene.add(keyLight);

    const violetRim = new THREE.PointLight(0xa855f7, 14, 18, 1.6);
    violetRim.position.set(3.8, -2.0, 3.2);
    scene.add(violetRim);

    const cyanFill = new THREE.PointLight(0x22d3ee, 10, 18, 1.6);
    cyanFill.position.set(-4.0, 2.4, 3.4);
    scene.add(cyanFill);

    // Master Group
    const masterGroup = new THREE.Group();
    scene.add(masterGroup);

    // Track disposable resources
    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];
    const textures: THREE.Texture[] = [];

    // 1. Inner Holographic Fresnel Plasma Core (Custom GLSL Shader)
    const plasmaGeo = new THREE.SphereGeometry(1.12, 48, 48);
    const plasmaMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uColorA: { value: new THREE.Color('#4f46e5') },
        uColorB: { value: new THREE.Color('#a855f7') },
        uColorC: { value: new THREE.Color('#22d3ee') },
      },
      vertexShader: `
        uniform float uTime;
        varying vec3 vNormal;
        varying vec3 vViewPos;
        varying vec3 vPos;
        void main() {
          vec3 p = position;
          float wave = sin(p.x * 3.8 + uTime * 1.1) * cos(p.y * 3.5 - uTime * 0.9) * 0.045;
          p += normal * wave;
          vPos = p;
          vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
          vNormal = normalize(normalMatrix * normal);
          vViewPos = -mvPosition.xyz;
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        uniform float uTime;
        uniform vec3 uColorA;
        uniform vec3 uColorB;
        uniform vec3 uColorC;
        varying vec3 vNormal;
        varying vec3 vViewPos;
        varying vec3 vPos;
        void main() {
          vec3 viewDir = normalize(vViewPos);
          float fresnel = pow(1.0 - max(dot(viewDir, vNormal), 0.0), 2.4);
          float pulse = 0.5 + 0.5 * sin(vPos.y * 3.2 - uTime * 1.4 + vPos.x * 2.1);
          float sweep = 0.5 + 0.5 * sin(vPos.z * 4.0 + uTime * 1.0);
          vec3 baseCol = mix(uColorA, uColorB, pulse);
          vec3 rimCol = mix(uColorB, uColorC, sweep);
          vec3 finalCol = mix(baseCol * 0.55, rimCol * 1.35, fresnel);
          float alpha = mix(0.28, 0.92, fresnel);
          gl_FragColor = vec4(finalCol, alpha);
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const plasmaCore = new THREE.Mesh(plasmaGeo, plasmaMat);
    plasmaCore.renderOrder = 1;
    masterGroup.add(plasmaCore);
    geometries.push(plasmaGeo);
    materials.push(plasmaMat);

    // 2. Sculpted Metallic VentureLens "V" Prism Core & Validation Beacon
    const emblemGroup = new THREE.Group();
    const armGeo = createEmblemArmGeometry();
    const armMat = new THREE.MeshPhysicalMaterial({
      color: 0xc4b5fd,
      metalness: 0.92,
      roughness: 0.16,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      emissive: 0x6d28d9,
      emissiveIntensity: 0.35,
    });
    const leftArm = new THREE.Mesh(armGeo, armMat);
    leftArm.position.set(-0.26, 0.06, 0);
    leftArm.rotation.z = 0.41;
    emblemGroup.add(leftArm);

    const rightArm = new THREE.Mesh(armGeo, armMat);
    rightArm.position.set(0.26, 0.06, 0);
    rightArm.rotation.z = -0.41;
    emblemGroup.add(rightArm);

    const beaconGeo = new THREE.OctahedronGeometry(0.19, 0);
    const beaconMat = new THREE.MeshPhysicalMaterial({
      color: 0x67e8f9,
      emissive: 0x06b6d4,
      emissiveIntensity: 1.4,
      metalness: 0.2,
      roughness: 0.1,
    });
    const beacon = new THREE.Mesh(beaconGeo, beaconMat);
    beacon.position.set(0, 0.35, 0);
    emblemGroup.add(beacon);

    // Inner precision halo framing the prism
    const coreHaloGeo = new THREE.TorusGeometry(0.82, 0.014, 12, 80);
    const coreHaloMat = new THREE.MeshStandardMaterial({
      color: 0xe0e7ff,
      emissive: 0x818cf8,
      emissiveIntensity: 0.7,
      metalness: 0.9,
      roughness: 0.2,
    });
    const coreHalo = new THREE.Mesh(coreHaloGeo, coreHaloMat);
    emblemGroup.add(coreHalo);

    masterGroup.add(emblemGroup);
    geometries.push(armGeo, beaconGeo, coreHaloGeo);
    materials.push(armMat, beaconMat, coreHaloMat);

    // 3. Outer Refractive Glass Shell
    const glassGeo = new THREE.SphereGeometry(1.58, 48, 48);
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0x818cf8,
      transparent: true,
      opacity: isSoftwareGl ? 0.24 : 0.34,
      transmission: isSoftwareGl ? 0 : 0.65,
      thickness: 0.9,
      ior: 1.45,
      roughness: 0.12,
      metalness: 0.05,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      depthWrite: false,
      attenuationColor: new THREE.Color('#6366f1'),
      attenuationDistance: 2.2,
    });
    const glassShell = new THREE.Mesh(glassGeo, glassMat);
    glassShell.renderOrder = 2;
    masterGroup.add(glassShell);
    geometries.push(glassGeo);
    materials.push(glassMat);

    // 4. Geodesic Intelligence Lattice + Instanced Vertex Nodes
    const latticeGeo = new THREE.IcosahedronGeometry(1.76, 1);
    const latticeWireGeo = new THREE.EdgesGeometry(latticeGeo);
    const latticeLineMat = new THREE.LineBasicMaterial({
      color: 0x8b5cf6,
      transparent: true,
      opacity: 0.28,
    });
    const latticeGroup = new THREE.Group();
    const latticeLines = new THREE.LineSegments(latticeWireGeo, latticeLineMat);
    latticeGroup.add(latticeLines);

    // Unique vertex extraction for clean instanced signal nodes
    const posAttr = latticeGeo.attributes.position;
    const uniqueVerts: THREE.Vector3[] = [];
    for (let i = 0; i < posAttr.count; i++) {
      const vx = posAttr.getX(i);
      const vy = posAttr.getY(i);
      const vz = posAttr.getZ(i);
      const exists = uniqueVerts.some(
        (v) => Math.abs(v.x - vx) < 0.02 && Math.abs(v.y - vy) < 0.02 && Math.abs(v.z - vz) < 0.02
      );
      if (!exists) uniqueVerts.push(new THREE.Vector3(vx, vy, vz));
    }

    const vertexNodeGeo = new THREE.SphereGeometry(0.036, 10, 10);
    const vertexNodeMat = new THREE.MeshBasicMaterial({ color: 0x67e8f9 });
    const vertexNodes = new THREE.InstancedMesh(vertexNodeGeo, vertexNodeMat, uniqueVerts.length);
    uniqueVerts.forEach((v, i) => {
      _dummy.position.copy(v);
      const scale = 0.8 + ((i * 37) % 10) * 0.05;
      _dummy.scale.setScalar(scale);
      _dummy.updateMatrix();
      vertexNodes.setMatrixAt(i, _dummy.matrix);
    });
    vertexNodes.instanceMatrix.needsUpdate = true;
    vertexNodes.computeBoundingSphere();
    latticeGroup.add(vertexNodes);

    masterGroup.add(latticeGroup);
    geometries.push(latticeGeo, latticeWireGeo, vertexNodeGeo);
    materials.push(latticeLineMat, vertexNodeMat);

    // 5. Three Precision Orbital Gyroscope Rings + Orbiting Signal Nodes
    const orbitalGroup = new THREE.Group();
    masterGroup.add(orbitalGroup);

    const ringSpecs = [
      { radius: 2.18, tube: 0.018, color: 0x67e8f9, emissive: 0x06b6d4, rx: 1.15, ry: 0.35, rz: 0.1 },
      { radius: 2.48, tube: 0.015, color: 0xc084fc, emissive: 0x9333ea, rx: -0.95, ry: 0.55, rz: 0.25 },
      { radius: 2.78, tube: 0.012, color: 0x818cf8, emissive: 0x4f46e5, rx: 0.45, ry: -0.3, rz: 1.02 },
    ];

    const ringMeshes: THREE.Mesh[] = [];
    ringSpecs.forEach((spec) => {
      const rGeo = new THREE.TorusGeometry(spec.radius, spec.tube, 14, 128);
      const rMat = new THREE.MeshStandardMaterial({
        color: spec.color,
        emissive: spec.emissive,
        emissiveIntensity: 0.85,
        metalness: 0.82,
        roughness: 0.24,
      });
      const rMesh = new THREE.Mesh(rGeo, rMat);
      rMesh.rotation.set(spec.rx, spec.ry, spec.rz);
      orbitalGroup.add(rMesh);
      ringMeshes.push(rMesh);
      geometries.push(rGeo);
      materials.push(rMat);

      // Attach 2 small satellite nodes per orbital ring
      const satGeo = new THREE.OctahedronGeometry(0.055, 0);
      const satMat = new THREE.MeshBasicMaterial({ color: spec.color });
      [0, Math.PI].forEach((angle) => {
        const sat = new THREE.Mesh(satGeo, satMat);
        sat.position.set(Math.cos(angle) * spec.radius, Math.sin(angle) * spec.radius, 0);
        rMesh.add(sat);
      });
      geometries.push(satGeo);
      materials.push(satMat);
    });

    // 6. Orbital Signal Particle Field (Instanced points with soft radial texture)
    const particleCount = 160;
    const pPositions = new Float32Array(particleCount * 3);
    const pColors = new Float32Array(particleCount * 3);
    const palette = [new THREE.Color('#a78bfa'), new THREE.Color('#6366f1'), new THREE.Color('#38bdf8')];

    for (let i = 0; i < particleCount; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 2.0 + Math.random() * 2.1;
      pPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pPositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.82;
      pPositions[i * 3 + 2] = r * Math.cos(phi);
      const col = palette[i % palette.length];
      pColors[i * 3] = col.r;
      pColors[i * 3 + 1] = col.g;
      pColors[i * 3 + 2] = col.b;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(pColors, 3));
    const discTex = createSoftDiscTexture('rgba(255,255,255,1)', 'rgba(196,181,253,0.45)');
    const particleMat = new THREE.PointsMaterial({
      size: 0.095,
      map: discTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.78,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    masterGroup.add(particles);
    geometries.push(particleGeo);
    materials.push(particleMat);
    textures.push(discTex);

    // 7. Grounded Volumetric Floor Glow Halo
    const glowPlaneGeo = new THREE.PlaneGeometry(5.6, 5.6);
    const floorGlowTex = createSoftDiscTexture('rgba(124,58,237,0.34)', 'rgba(56,189,248,0.12)');
    const glowPlaneMat = new THREE.MeshBasicMaterial({
      map: floorGlowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
    });
    const glowPlane = new THREE.Mesh(glowPlaneGeo, glowPlaneMat);
    glowPlane.rotation.x = -Math.PI / 2;
    glowPlane.position.y = -2.25;
    scene.add(glowPlane);
    geometries.push(glowPlaneGeo);
    materials.push(glowPlaneMat);
    textures.push(floorGlowTex);

    // Mouse Parallax & Damping State
    let targetMouseX = 0;
    let targetMouseY = 0;
    let smoothX = 0;
    let smoothY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -((e.clientY / window.innerHeight) * 2 - 1);
      targetMouseX = THREE.MathUtils.clamp(x, -1, 1);
      targetMouseY = THREE.MathUtils.clamp(y, -1, 1);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    // Resize Handler
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 520;
      const h = container.clientHeight || 520;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    // Visibility Pausing (off-screen & hidden tab)
    let isVisible = true;
    let isTabVisible = document.visibilityState === 'visible';

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.04 }
    );
    observer.observe(rootEl);

    const handleVisibility = () => {
      isTabVisible = document.visibilityState === 'visible';
    };
    document.addEventListener('visibilitychange', handleVisibility);

    // Pre-warm shaders on GPU
    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    setIsLoaded(true);

    // Animation Loop with Software-WebGL Pacing
    let frameId = 0;
    let disposed = false;
    const clock = new THREE.Clock();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = typeof gl.fenceSync === 'function' ? gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0) : null;
      if (!sync) {
        frameId = window.setTimeout(cb, 90);
        return;
      }
      gl.flush();
      const poll = () => {
        if (disposed) {
          gl.deleteSync(sync);
          return;
        }
        const state = gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 8);
        } else {
          gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 85);
        }
      };
      frameId = window.setTimeout(poll, 8);
    }

    const applyPanelParallax = (px: number, py: number) => {
      if (prefersReducedMotion) return;
      if (panelTopRef.current) {
        panelTopRef.current.style.transform = `translate3d(${(-px * 10).toFixed(1)}px, ${(py * 8).toFixed(1)}px, 0)`;
      }
      if (panelMidRef.current) {
        panelMidRef.current.style.transform = `translate3d(${(px * 12).toFixed(1)}px, ${(-py * 9).toFixed(1)}px, 0)`;
      }
      if (panelBottomRef.current) {
        panelBottomRef.current.style.transform = `translate3d(${(-px * 8).toFixed(1)}px, ${(py * 6).toFixed(1)}px, 0)`;
      }
    };

    const renderFrame = () => {
      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      if (!prefersReducedMotion) {
        plasmaMat.uniforms.uTime.value = elapsed;

        latticeGroup.rotation.y -= delta * 0.14;
        latticeGroup.rotation.x = Math.sin(elapsed * 0.25) * 0.1;

        ringMeshes[0].rotation.z += delta * 0.34;
        ringMeshes[1].rotation.z -= delta * 0.24;
        ringMeshes[2].rotation.y += delta * 0.18;

        emblemGroup.rotation.y = Math.sin(elapsed * 0.55) * 0.28;
        beacon.rotation.y += delta * 1.1;
        beacon.position.y = 0.35 + Math.sin(elapsed * 2.2) * 0.04;
        coreHalo.rotation.x = Math.PI / 2.2 + Math.sin(elapsed * 0.7) * 0.2;

        particles.rotation.y += delta * 0.06;
        particles.rotation.x = Math.sin(elapsed * 0.18) * 0.08;

        masterGroup.position.y = Math.sin(elapsed * 1.15) * 0.1;

        smoothX = THREE.MathUtils.damp(smoothX, targetMouseX, 3.8, delta);
        smoothY = THREE.MathUtils.damp(smoothY, targetMouseY, 3.8, delta);
        masterGroup.rotation.y = smoothX * 0.34;
        masterGroup.rotation.x = -smoothY * 0.22;

        applyPanelParallax(smoothX, smoothY);
      }

      renderer.render(scene, camera);
    };

    // Initial frame
    renderFrame();

    const tick = () => {
      if (disposed) return;

      if (prefersReducedMotion) {
        return; // Keep single crisp static frame for reduced-motion users
      }

      if (isVisible && isTabVisible && !contextLost) {
        renderFrame();
        if (isSoftwareGl) {
          afterDraw(tick);
        } else {
          frameId = requestAnimationFrame(tick);
        }
      } else {
        // Lightly poll while paused off-screen
        frameId = window.setTimeout(tick, 240);
      }
    };

    if (!prefersReducedMotion) {
      if (isSoftwareGl) afterDraw(tick);
      else frameId = requestAnimationFrame(tick);
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      observer.disconnect();
      document.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);

      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }

      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
      envRT.dispose();
      renderer.dispose();
    };
  }, []);

  const showFallback = !webGlAvailable || contextLost;

  return (
    <div
      ref={rootRef}
      className={`relative w-full max-w-[560px] h-[360px] sm:h-[460px] lg:h-[520px] mx-auto flex items-center justify-center select-none ${className}`}
    >
      {/* Volumetric radial atmosphere behind the orb (adds depth in both Light & Dark themes) */}
      <div
        aria-hidden="true"
        className="absolute inset-4 rounded-full pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 48% 46%, rgba(124, 58, 237, 0.34) 0%, rgba(79, 70, 229, 0.2) 38%, rgba(14, 165, 233, 0.1) 62%, transparent 78%)',
        }}
      />

      {/* Isolated WebGL Canvas Container */}
      {!showFallback && (
        <div
          ref={mountRef}
          aria-label="Interactive 3D holographic AI startup intelligence orb"
          className={`w-full h-full relative z-10 transition-opacity duration-700 ${
            isLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}

      {/* Graceful non-WebGL CSS/SVG 3D Orb Fallback */}
      {showFallback && (
        <div className="relative z-10 w-64 h-64 sm:w-72 sm:h-72 flex items-center justify-center">
          <div className="absolute inset-0 rounded-full border border-sky-500/45 dark:border-cyan-400/40 vl-animate-orbit" />
          <div className="absolute inset-4 rounded-full border border-purple-500/50 dark:border-purple-400/50 vl-animate-orbit-reverse" />
          <div className="absolute inset-9 rounded-full border border-indigo-500/45 dark:border-indigo-400/40" />
          <div
            className="w-36 h-36 rounded-full flex items-center justify-center shadow-2xl"
            style={{
              background:
                'radial-gradient(circle at 35% 30%, #38bdf8 0%, #6366f1 44%, #4c1d95 85%)',
              boxShadow: '0 0 70px rgba(109, 40, 217, 0.45)',
            }}
          >
            <svg viewBox="0 0 64 64" className="w-16 h-16" fill="none" aria-hidden="true">
              <path
                d="M16 18L32 48L48 18"
                stroke="#ffffff"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="32" cy="20" r="4" fill="#67e8f9" />
            </svg>
          </div>
        </div>
      )}

      {/* Floating Glass Metric Panels Around the Orb (safe translucent glass without backdrop-blur over WebGL) */}
      <div className="pointer-events-none absolute inset-0 z-20 flex flex-col justify-between py-2 sm:py-5 px-0 sm:px-2">
        {/* Top-left: Total Market */}
        <div
          ref={panelTopRef}
          className="self-start vl-glass-flat rounded-2xl px-3.5 py-2.5 sm:px-4 sm:py-3 max-w-[186px] sm:max-w-[214px] will-change-transform vl-animate-float"
        >
          <p className="text-[11px] font-semibold text-indigo-700 dark:text-indigo-200/90">
            Total Market Size
          </p>
          <div className="mt-1 flex items-baseline gap-2 tabular-nums">
            <span className="text-base sm:text-lg font-bold text-slate-900 dark:text-white font-mono">94</span>
            <span className="text-[11px] font-medium text-sky-700 dark:text-cyan-300">High Demand</span>
          </div>
          <div className="mt-2 h-1.5 w-full rounded-full bg-indigo-100 dark:bg-white/10 overflow-hidden">
            <div
              className="h-full rounded-full"
              style={{
                width: '94%',
                background: 'linear-gradient(90deg, #6366f1, #0ea5e9)',
              }}
            />
          </div>
        </div>

        {/* Middle-right: Competition */}
        <div
          ref={panelMidRef}
          className="self-end vl-glass-flat rounded-2xl px-3.5 py-2.5 sm:px-4 sm:py-3 max-w-[182px] sm:max-w-[208px] will-change-transform vl-animate-float-delayed"
        >
          <p className="text-[11px] font-semibold text-purple-700 dark:text-purple-200/90">
            Competition Check
          </p>
          <div className="mt-1 flex items-baseline gap-2 tabular-nums">
            <span className="text-base sm:text-lg font-bold text-slate-900 dark:text-white font-mono">88</span>
            <span className="text-[11px] font-medium text-purple-700 dark:text-purple-300">Clear Opening</span>
          </div>
          <div className="mt-2 h-1.5 w-full rounded-full bg-purple-100 dark:bg-white/10 overflow-hidden">
            <div
              className="h-full rounded-full"
              style={{
                width: '88%',
                background: 'linear-gradient(90deg, #9333ea, #6366f1)',
              }}
            />
          </div>
        </div>

        {/* Bottom-left: Growth */}
        <div
          ref={panelBottomRef}
          className="self-start vl-glass-flat rounded-2xl px-3.5 py-2.5 sm:px-4 sm:py-3 max-w-[186px] sm:max-w-[214px] will-change-transform vl-animate-float-slow"
        >
          <p className="text-[11px] font-semibold text-sky-700 dark:text-cyan-200/90">
            Growth Potential
          </p>
          <div className="mt-1 flex items-baseline gap-2 tabular-nums">
            <span className="text-base sm:text-lg font-bold text-slate-900 dark:text-white font-mono">+34%</span>
            <span className="text-[11px] font-medium text-emerald-700 dark:text-emerald-300">Yearly Growth</span>
          </div>
          <p className="mt-1 text-[10px] text-slate-500 dark:text-slate-400">Sample preview</p>
        </div>
      </div>
    </div>
  );
};
