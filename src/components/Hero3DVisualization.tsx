import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface Hero3DProps {
  className?: string;
}

export const Hero3DVisualization: React.FC<Hero3DProps> = ({ className = '' }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [webGlAvailable, setWebGlAvailable] = useState<boolean>(true);
  const [isLoaded, setIsLoaded] = useState<boolean>(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Check prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Test WebGL availability
    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebGlAvailable(false);
      return;
    }

    if (!renderer) {
      setWebGlAvailable(false);
      return;
    }

    const width = container.clientWidth || 480;
    const height = container.clientHeight || 480;

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    container.appendChild(renderer.domElement);

    // Scene & Camera
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, 7.2);

    // Master group for floating animation and mouse parallax
    const masterGroup = new THREE.Group();
    scene.add(masterGroup);

    // 1. Central Translucent Glass Sphere
    const sphereGeo = new THREE.SphereGeometry(1.65, 48, 48);
    const sphereMat = new THREE.MeshPhysicalMaterial({
      color: 0x6366f1,
      transparent: true,
      opacity: 0.38,
      roughness: 0.15,
      metalness: 0.1,
      transmission: 0.8,
      ior: 1.35,
      clearcoat: 0.8,
      clearcoatRoughness: 0.1,
    });
    const glassSphere = new THREE.Mesh(sphereGeo, sphereMat);
    masterGroup.add(glassSphere);

    // Inner wireframe sphere for tech/intelligence grid effect
    const innerWireGeo = new THREE.IcosahedronGeometry(1.35, 2);
    const innerWireMat = new THREE.MeshBasicMaterial({
      color: 0x818cf8,
      wireframe: true,
      transparent: true,
      opacity: 0.22,
    });
    const innerWire = new THREE.Mesh(innerWireGeo, innerWireMat);
    masterGroup.add(innerWire);

    // 2. Central Glowing VentureLens "V" Emblem
    const emblemGroup = new THREE.Group();
    const barGeo = new THREE.BoxGeometry(0.2, 1.15, 0.22);
    const emblemMat = new THREE.MeshStandardMaterial({
      color: 0xa855f7,
      emissive: 0x8b5cf6,
      emissiveIntensity: 0.85,
      roughness: 0.2,
      metalness: 0.8,
    });

    const leftBar = new THREE.Mesh(barGeo, emblemMat);
    leftBar.position.set(-0.25, 0.1, 0);
    leftBar.rotation.z = Math.PI / 8; // ~22.5 deg
    emblemGroup.add(leftBar);

    const rightBar = new THREE.Mesh(barGeo, emblemMat);
    rightBar.position.set(0.25, 0.1, 0);
    rightBar.rotation.z = -Math.PI / 8;
    emblemGroup.add(rightBar);

    // Central glowing core pulse
    const coreGeo = new THREE.SphereGeometry(0.22, 16, 16);
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.85,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    coreMesh.position.set(0, -0.25, 0.05);
    emblemGroup.add(coreMesh);

    masterGroup.add(emblemGroup);

    // 3. Orbital Rings
    const orbitalGroup = new THREE.Group();
    masterGroup.add(orbitalGroup);

    // Ring 1 (Cyan)
    const ring1Geo = new THREE.TorusGeometry(2.35, 0.022, 16, 120);
    const ring1Mat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x06b6d4,
      emissiveIntensity: 0.9,
      roughness: 0.3,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.x = Math.PI / 2.8;
    ring1.rotation.y = 0.25;
    orbitalGroup.add(ring1);

    // Ring 2 (Purple)
    const ring2Geo = new THREE.TorusGeometry(2.65, 0.018, 16, 120);
    const ring2Mat = new THREE.MeshStandardMaterial({
      color: 0xa855f7,
      emissive: 0x9333ea,
      emissiveIntensity: 0.85,
      roughness: 0.3,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.x = -Math.PI / 3.2;
    ring2.rotation.y = 0.45;
    orbitalGroup.add(ring2);

    // Ring 3 (Indigo)
    const ring3Geo = new THREE.TorusGeometry(2.95, 0.014, 16, 120);
    const ring3Mat = new THREE.MeshStandardMaterial({
      color: 0x6366f1,
      emissive: 0x4f46e5,
      emissiveIntensity: 0.7,
      roughness: 0.3,
    });
    const ring3 = new THREE.Mesh(ring3Geo, ring3Mat);
    ring3.rotation.z = Math.PI / 3.5;
    ring3.rotation.x = 0.3;
    orbitalGroup.add(ring3);

    // 4. Floating Data Nodes
    const nodesGroup = new THREE.Group();
    orbitalGroup.add(nodesGroup);

    const nodePositions: THREE.Vector3[] = [];
    const nodeCount = 10;
    const nodeGeo = new THREE.SphereGeometry(0.065, 12, 12);
    const nodeMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });

    for (let i = 0; i < nodeCount; i++) {
      const angle = (i / nodeCount) * Math.PI * 2;
      const radius = 2.45 + (i % 3) * 0.25;
      const x = Math.cos(angle) * radius;
      const y = Math.sin(angle) * (radius * 0.45);
      const z = Math.sin(angle * 2) * 0.75;

      const nodeMesh = new THREE.Mesh(nodeGeo, nodeMat);
      nodeMesh.position.set(x, y, z);
      nodesGroup.add(nodeMesh);
      nodePositions.push(new THREE.Vector3(x, y, z));
    }

    // Connect some nodes with subtle lines
    const linePoints: THREE.Vector3[] = [];
    for (let i = 0; i < nodePositions.length; i++) {
      const nextIdx = (i + 1) % nodePositions.length;
      linePoints.push(nodePositions[i], nodePositions[nextIdx]);
    }
    const lineGeo = new THREE.BufferGeometry().setFromPoints(linePoints);
    const lineMat = new THREE.LineBasicMaterial({
      color: 0x818cf8,
      transparent: true,
      opacity: 0.25,
    });
    const nodeLines = new THREE.LineSegments(lineGeo, lineMat);
    nodesGroup.add(nodeLines);

    // 5. Lighting
    const ambientLight = new THREE.AmbientLight(0x0f172a, 2.0);
    scene.add(ambientLight);

    const cyanPoint = new THREE.PointLight(0x06b6d4, 4.5, 15);
    cyanPoint.position.set(-3.5, 2.5, 4);
    scene.add(cyanPoint);

    const purplePoint = new THREE.PointLight(0xa855f7, 5.0, 15);
    purplePoint.position.set(3.5, -2.5, 3.5);
    scene.add(purplePoint);

    const topWhite = new THREE.DirectionalLight(0xffffff, 1.2);
    topWhite.position.set(0, 5, 5);
    scene.add(topWhite);

    // Mouse Parallax
    let targetMouseX = 0;
    let targetMouseY = 0;
    let currentMouseX = 0;
    let currentMouseY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      targetMouseX = x * 0.35;
      targetMouseY = y * 0.35;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Resize Handler
    const handleResize = () => {
      if (!container || !renderer) return;
      const newWidth = container.clientWidth || 480;
      const newHeight = container.clientHeight || 480;
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
    };

    window.addEventListener('resize', handleResize);

    // Intersection Observer to pause rendering when off-screen
    let isVisible = true;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isVisible = entry.isIntersecting;
        });
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    setIsLoaded(true);

    // Animation Loop
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      if (!isVisible) return;

      const delta = clock.getDelta();
      const elapsedTime = clock.getElapsedTime();

      if (!prefersReducedMotion) {
        // Continuous smooth rotation
        orbitalGroup.rotation.y += delta * 0.28;
        orbitalGroup.rotation.x = Math.sin(elapsedTime * 0.3) * 0.12;

        innerWire.rotation.y -= delta * 0.15;
        innerWire.rotation.x += delta * 0.08;

        glassSphere.rotation.y += delta * 0.05;

        // Pulse the central core
        const coreScale = 1 + Math.sin(elapsedTime * 3) * 0.15;
        coreMesh.scale.set(coreScale, coreScale, coreScale);

        // Gentle floating vertical oscillation
        masterGroup.position.y = Math.sin(elapsedTime * 1.4) * 0.12;

        // Smooth mouse damping
        currentMouseX += (targetMouseX - currentMouseX) * 0.06;
        currentMouseY += (targetMouseY - currentMouseY) * 0.06;

        masterGroup.rotation.y = currentMouseX;
        masterGroup.rotation.x = -currentMouseY;
      }

      renderer.render(scene, camera);
    };

    animate();

    // Cleanup
    return () => {
      cancelAnimationFrame(animationFrameId);
      observer.disconnect();
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);

      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }

      // Dispose geometries & materials
      sphereGeo.dispose();
      sphereMat.dispose();
      innerWireGeo.dispose();
      innerWireMat.dispose();
      barGeo.dispose();
      emblemMat.dispose();
      coreGeo.dispose();
      coreMat.dispose();
      ring1Geo.dispose();
      ring1Mat.dispose();
      ring2Geo.dispose();
      ring2Mat.dispose();
      ring3Geo.dispose();
      ring3Mat.dispose();
      nodeGeo.dispose();
      nodeMat.dispose();
      lineGeo.dispose();
      lineMat.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div className={`relative w-full max-w-[480px] h-[380px] sm:h-[460px] mx-auto flex items-center justify-center select-none ${className}`}>
      {/* Soft background glow */}
      <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/15 via-purple-500/10 to-cyan-500/15 rounded-full blur-3xl pointer-events-none" />

      {/* WebGL Canvas Container */}
      <div
        ref={containerRef}
        className={`w-full h-full relative z-10 transition-opacity duration-700 ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Floating 3D Metric Badges Anchored Around Centerpiece */}
      <div className="absolute z-20 pointer-events-none inset-0 flex flex-col justify-between p-3 sm:p-5">
        {/* Top-left: Market Badge */}
        <div className="self-start bg-slate-900/90 backdrop-blur-md border border-indigo-500/40 rounded-xl px-3 py-2 shadow-xl shadow-indigo-950/40 transform -translate-y-1 hover:translate-y-0 transition-transform animate-in fade-in duration-500">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-[11px] font-bold text-slate-300 uppercase tracking-wider">Market</span>
          </div>
          <div className="flex items-baseline gap-1.5 mt-0.5">
            <span className="text-sm font-extrabold text-white">TAM $18.4B</span>
            <span className="text-[10px] font-semibold text-emerald-400">· Score 94</span>
          </div>
        </div>

        {/* Middle-right: Competition Badge */}
        <div className="self-end bg-slate-900/90 backdrop-blur-md border border-purple-500/40 rounded-xl px-3 py-2 shadow-xl shadow-purple-950/40 transform translate-x-1 hover:translate-x-0 transition-transform animate-in fade-in duration-600">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-purple-400 animate-pulse" />
            <span className="text-[11px] font-bold text-slate-300 uppercase tracking-wider">Competition</span>
          </div>
          <div className="flex items-baseline gap-1.5 mt-0.5">
            <span className="text-sm font-extrabold text-white">High Moat</span>
            <span className="text-[10px] font-semibold text-purple-300">· Score 88</span>
          </div>
        </div>

        {/* Bottom-left: Feasibility Badge */}
        <div className="self-start bg-slate-900/90 backdrop-blur-md border border-cyan-500/40 rounded-xl px-3 py-2 shadow-xl shadow-cyan-950/40 transform translate-y-1 hover:translate-y-0 transition-transform animate-in fade-in duration-700">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            <span className="text-[11px] font-bold text-slate-300 uppercase tracking-wider">Feasibility</span>
          </div>
          <div className="flex items-baseline gap-1.5 mt-0.5">
            <span className="text-sm font-extrabold text-white">Tech Ready</span>
            <span className="text-[10px] font-semibold text-cyan-300">· Score 92</span>
          </div>
        </div>
      </div>

      {/* WebGL Fallback if device disables WebGL */}
      {!webGlAvailable && (
        <div className="relative w-64 h-64 rounded-full bg-gradient-to-tr from-indigo-600 via-purple-600 to-cyan-500 p-1 shadow-2xl animate-pulse flex items-center justify-center">
          <div className="w-full h-full bg-slate-950/80 rounded-full flex flex-col items-center justify-center text-center p-4">
            <span className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 to-cyan-300">
              V
            </span>
            <span className="text-xs font-bold text-slate-300 mt-2">VentureLens 3D Core</span>
          </div>
        </div>
      )}
    </div>
  );
};
