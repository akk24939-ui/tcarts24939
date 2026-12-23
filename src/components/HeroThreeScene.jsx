import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useTheme } from '../context/ThemeProvider';

/**
 * Interactive Three.js 3D Architectural Campus Pavilion + Floating Light Particles.
 * Adapts lighting, material reflectivity, and particle aura dynamically between
 * Light Mode (warm ivory/sky-blue architectural geometry) and Dark Mode (electric blue & purple neon lattice).
 */
export default function HeroThreeScene() {
  const containerRef = useRef(null);
  const { isDark, prefersReducedMotion } = useTheme();
  const isDarkRef = useRef(isDark);
  isDarkRef.current = isDark;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    let animationFrameId = null;
    let renderer;

    try {
      const width = container.clientWidth || window.innerWidth;
      const height = container.clientHeight || window.innerHeight;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
      camera.position.set(0, 1.4, 9.2);

      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
      renderer.setSize(width, height);
      container.innerHTML = '';
      container.appendChild(renderer.domElement);

      // Architectural Campus Courtyard Pavilion Group (stylized South Indian heritage colonnade + dome/tower)
      const buildingGroup = new THREE.Group();
      buildingGroup.position.set(2.35, -0.35, 0);
      scene.add(buildingGroup);

      const frameMaterial = new THREE.MeshStandardMaterial({
        color: isDarkRef.current ? 0x4ea5ff : 0x174a83,
        metalness: 0.45,
        roughness: 0.25,
        transparent: true,
        opacity: isDarkRef.current ? 0.32 : 0.22,
      });

      const wireMaterial = new THREE.LineBasicMaterial({
        color: isDarkRef.current ? 0x55a9ff : 0x2463a6,
        transparent: true,
        opacity: isDarkRef.current ? 0.58 : 0.35,
      });

      const goldMaterial = new THREE.MeshStandardMaterial({
        color: isDarkRef.current ? 0xd8b56d : 0xc7a45b,
        metalness: 0.72,
        roughness: 0.22,
        transparent: true,
        opacity: isDarkRef.current ? 0.72 : 0.55,
      });

      const addArchitecturalBlock = (w, h, d, x, y, z, mat = frameMaterial) => {
        const geo = new THREE.BoxGeometry(w, h, d);
        const mesh = new THREE.Mesh(geo, mat);
        mesh.position.set(x, y, z);
        buildingGroup.add(mesh);

        const edges = new THREE.EdgesGeometry(geo);
        const line = new THREE.LineSegments(edges, wireMaterial);
        line.position.set(x, y, z);
        buildingGroup.add(line);
      };

      // Base plinth & courtyard terraces
      addArchitecturalBlock(4.4, 0.22, 2.8, 0, -1.2, 0);
      addArchitecturalBlock(3.9, 0.16, 2.4, 0, -0.98, 0);

      // Left & right academic wings (mirroring courtyard structure in Back View.jpeg)
      addArchitecturalBlock(0.85, 1.85, 2.2, -1.5, 0.05, 0);
      addArchitecturalBlock(0.85, 1.85, 2.2, 1.5, 0.05, 0);

      // Central rear academic pavilion & colonnade bridge
      addArchitecturalBlock(2.2, 1.95, 0.75, 0, 0.1, -0.75);
      addArchitecturalBlock(2.4, 0.18, 0.9, 0, 1.15, -0.75, goldMaterial);

      // Heritage tower crown / gopuram-inspired stepped lantern
      addArchitecturalBlock(1.25, 0.55, 0.6, 0, 1.52, -0.75);
      addArchitecturalBlock(0.72, 0.45, 0.45, 0, 2.02, -0.75, goldMaterial);

      // Colonnade pillars along courtyard front
      [-1.1, -0.55, 0.55, 1.1].forEach((px) => {
        const cylGeo = new THREE.CylinderGeometry(0.06, 0.075, 1.75, 12);
        const pillar = new THREE.Mesh(cylGeo, frameMaterial);
        pillar.position.set(px, -0.02, 0.85);
        buildingGroup.add(pillar);
      });

      // Subtle orbiting ring (knowledge halo)
      const ringGeo = new THREE.TorusGeometry(2.65, 0.015, 12, 84);
      const ringMat = new THREE.MeshBasicMaterial({
        color: isDarkRef.current ? 0x9b5cff : 0xc7a45b,
        transparent: true,
        opacity: isDarkRef.current ? 0.42 : 0.28,
      });
      const haloRing = new THREE.Mesh(ringGeo, ringMat);
      haloRing.rotation.x = Math.PI / 2.4;
      haloRing.position.set(0, 0.35, -0.2);
      buildingGroup.add(haloRing);

      // Floating Ambient Particles (glowing energy nodes in Dark, warm sunlight motes in Light)
      const particleCount = 130;
      const positions = new Float32Array(particleCount * 3);
      for (let i = 0; i < particleCount; i += 1) {
        positions[i * 3] = (Math.random() - 0.5) * 16;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 9;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 7;
      }
      const particleGeo = new THREE.BufferGeometry();
      particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      const particleMat = new THREE.PointsMaterial({
        size: isDarkRef.current ? 0.065 : 0.048,
        color: isDarkRef.current ? 0x55a9ff : 0xc7a45b,
        transparent: true,
        opacity: isDarkRef.current ? 0.72 : 0.42,
      });
      const particles = new THREE.Points(particleGeo, particleMat);
      scene.add(particles);

      // Lights
      const ambientLight = new THREE.AmbientLight(0xffffff, 0.9);
      scene.add(ambientLight);
      const dirLight = new THREE.DirectionalLight(isDarkRef.current ? 0x4ea5ff : 0xfff3d6, 1.5);
      dirLight.position.set(4, 6, 5);
      scene.add(dirLight);
      const accentLight = new THREE.PointLight(isDarkRef.current ? 0x9b5cff : 0x4b91c8, 1.3, 18);
      accentLight.position.set(-3, 2, 4);
      scene.add(accentLight);

      let mouseX = 0;
      let mouseY = 0;

      const onPointerMove = (e) => {
        mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
        mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
      };

      const onResize = () => {
        if (!container || !renderer) return;
        const nextW = container.clientWidth || window.innerWidth;
        const nextH = container.clientHeight || window.innerHeight;
        camera.aspect = nextW / nextH;
        camera.updateProjectionMatrix();
        renderer.setSize(nextW, nextH);
        buildingGroup.position.x = nextW < 900 ? 0 : 2.35;
      };

      onResize();
      window.addEventListener('pointermove', onPointerMove, { passive: true });
      window.addEventListener('resize', onResize);

      const clock = new THREE.Clock();

      const animate = () => {
        const elapsed = clock.getElapsedTime();

        // Sync colors dynamically when user toggles Dark / Light mode
        const dark = isDarkRef.current;
        frameMaterial.color.setHex(dark ? 0x4ea5ff : 0x174a83);
        frameMaterial.opacity = dark ? 0.3 : 0.16;
        wireMaterial.color.setHex(dark ? 0x55a9ff : 0x2463a6);
        wireMaterial.opacity = dark ? 0.58 : 0.32;
        goldMaterial.color.setHex(dark ? 0xd8b56d : 0xc7a45b);
        ringMat.color.setHex(dark ? 0x9b5cff : 0xc7a45b);
        ringMat.opacity = dark ? 0.42 : 0.25;
        particleMat.color.setHex(dark ? 0x55a9ff : 0xc7a45b);
        particleMat.opacity = dark ? 0.72 : 0.38;
        dirLight.color.setHex(dark ? 0x4ea5ff : 0xfff3d6);
        accentLight.color.setHex(dark ? 0x9b5cff : 0x4b91c8);

        if (!prefersReducedMotion) {
          const targetRotY = -0.35 + mouseX * 0.28 + Math.sin(elapsed * 0.35) * 0.12;
          const targetRotX = 0.08 + mouseY * 0.12;
          buildingGroup.rotation.y += (targetRotY - buildingGroup.rotation.y) * 0.04;
          buildingGroup.rotation.x += (targetRotX - buildingGroup.rotation.x) * 0.04;
          haloRing.rotation.z = elapsed * 0.18;
          particles.rotation.y = elapsed * 0.03 + mouseX * 0.06;
          particles.rotation.x = mouseY * 0.04;
        }

        renderer.render(scene, camera);
        animationFrameId = window.requestAnimationFrame(animate);
      };

      animate();

      return () => {
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('resize', onResize);
        if (animationFrameId) window.cancelAnimationFrame(animationFrameId);
        if (renderer) {
          renderer.dispose();
          if (renderer.domElement && renderer.domElement.parentNode === container) {
            container.removeChild(renderer.domElement);
          }
        }
      };
    } catch {
      return undefined;
    }
  }, [prefersReducedMotion]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[2] opacity-85"
    />
  );
}
