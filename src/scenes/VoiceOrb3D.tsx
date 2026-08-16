import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { VoiceState } from '../types/voice';

interface VoiceOrb3DProps {
  state: VoiceState;
  className?: string;
  interactive?: boolean;
}

export const VoiceOrb3D: React.FC<VoiceOrb3DProps> = ({
  state,
  className = 'w-full h-full min-h-[320px]',
  interactive = true
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const stateRef = useRef(state);
  stateRef.current = state;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Check prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Scene, Camera, Renderer
    const scene = new THREE.Scene();
    const width = container.clientWidth || 380;
    const height = container.clientHeight || 340;

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 5.2;

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Group for all elements
    const mainGroup = new THREE.Group();
    scene.add(mainGroup);

    // 1. Central Core Holographic Sphere (Icosahedron wireframe + glowing points)
    const coreGeometry = new THREE.IcosahedronGeometry(1.35, 4);
    const coreMaterial = new THREE.MeshStandardMaterial({
      color: 0x0284c7,
      emissive: 0x0369a1,
      emissiveIntensity: 0.6,
      wireframe: true,
      transparent: true,
      opacity: 0.85,
      roughness: 0.2,
      metalness: 0.8
    });
    const coreMesh = new THREE.Mesh(coreGeometry, coreMaterial);
    mainGroup.add(coreMesh);

    // Inner glowing sphere
    const innerGeo = new THREE.SphereGeometry(1.0, 32, 32);
    const innerMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 0.9,
      transparent: true,
      opacity: 0.5,
      roughness: 0.3
    });
    const innerMesh = new THREE.Mesh(innerGeo, innerMat);
    mainGroup.add(innerMesh);

    // 2. Orbital Rings (Torus geometry for technological vibe)
    const ringGeo1 = new THREE.TorusGeometry(2.0, 0.02, 16, 100);
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.75
    });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.x = Math.PI / 3;
    mainGroup.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(2.3, 0.015, 16, 100);
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: 0x0ea5e9,
      transparent: true,
      opacity: 0.5
    });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.y = Math.PI / 4;
    ring2.rotation.x = -Math.PI / 6;
    mainGroup.add(ring2);

    const ringGeo3 = new THREE.TorusGeometry(2.55, 0.01, 16, 100);
    const ringMat3 = new THREE.MeshBasicMaterial({
      color: 0x6366f1,
      transparent: true,
      opacity: 0.4
    });
    const ring3 = new THREE.Mesh(ringGeo3, ringMat3);
    ring3.rotation.z = Math.PI / 2.5;
    mainGroup.add(ring3);

    // 3. Floating Surrounding Neural Particle Cloud
    const particleCount = 280;
    const particlePositions = new Float32Array(particleCount * 3);
    const particleOriginalPositions: number[] = [];

    for (let i = 0; i < particleCount; i++) {
      const radius = 1.8 + Math.random() * 1.6;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);

      const x = radius * Math.sin(phi) * Math.cos(theta);
      const y = radius * Math.sin(phi) * Math.sin(theta);
      const z = radius * Math.cos(phi);

      particlePositions[i * 3] = x;
      particlePositions[i * 3 + 1] = y;
      particlePositions[i * 3 + 2] = z;

      particleOriginalPositions.push(x, y, z);
    }

    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute(
      'position',
      new THREE.BufferAttribute(particlePositions, 3)
    );

    const particleMaterial = new THREE.PointsMaterial({
      color: 0x67e8f9,
      size: 0.05,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending
    });

    const particles = new THREE.Points(particleGeometry, particleMaterial);
    mainGroup.add(particles);

    // 4. Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.2);
    scene.add(ambientLight);

    const pointLight1 = new THREE.PointLight(0x0284c7, 3, 10);
    pointLight1.position.set(3, 3, 3);
    scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(0x6366f1, 2.5, 10);
    pointLight2.position.set(-3, -3, 2);
    scene.add(pointLight2);

    // Mouse tracking
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      if (!interactive) return;
      const rect = container.getBoundingClientRect();
      mouseX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouseY = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
    };

    window.addEventListener('mousemove', handleMouseMove);

    // ResizeObserver
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width: newW, height: newH } = entry.contentRect;
        if (newW > 0 && newH > 0) {
          camera.aspect = newW / newH;
          camera.updateProjectionMatrix();
          renderer.setSize(newW, newH);
        }
      }
    });
    resizeObserver.observe(container);

    // Animation Loop
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const elapsedTime = clock.getElapsedTime();
      const currentState = stateRef.current;

      // Mouse smooth interpolation
      targetX += (mouseX - targetX) * 0.05;
      targetY += (mouseY - targetY) * 0.05;

      mainGroup.rotation.y = targetX * 0.5;
      mainGroup.rotation.x = -targetY * 0.5;

      if (!prefersReducedMotion) {
        // Base Rotations
        ring1.rotation.z += 0.008;
        ring2.rotation.x += 0.006;
        ring3.rotation.y += 0.009;

        // Dynamics depending on voice state
        let speedMultiplier = 1.0;
        let pulseScale = 1.0;

        if (currentState === 'listening') {
          // Energetic pulsing wave
          speedMultiplier = 3.2;
          pulseScale = 1.0 + Math.sin(elapsedTime * 9) * 0.12 + Math.sin(elapsedTime * 17) * 0.05;
          coreMaterial.color.setHex(0xe11d48); // Rose / Crimson
          coreMaterial.emissive.setHex(0xbe123c);
          innerMat.color.setHex(0xf43f5e);
          innerMat.emissive.setHex(0xe11d48);
          particleMaterial.color.setHex(0xfb7185);
          ringMat1.color.setHex(0xf43f5e);
          ringMat2.color.setHex(0xfb7185);
        } else if (currentState === 'processing') {
          // Fast neural spin
          speedMultiplier = 4.5;
          pulseScale = 1.0 + Math.sin(elapsedTime * 6) * 0.08;
          coreMaterial.color.setHex(0x7c3aed); // Indigo / Violet
          coreMaterial.emissive.setHex(0x6d28d9);
          innerMat.color.setHex(0xa855f7);
          innerMat.emissive.setHex(0x7c3aed);
          particleMaterial.color.setHex(0xc084fc);
          ringMat1.color.setHex(0x9333ea);
          ringMat2.color.setHex(0xa855f7);
        } else if (currentState === 'success') {
          // Radiant Emerald / Teal
          speedMultiplier = 1.3;
          pulseScale = 1.0 + Math.sin(elapsedTime * 4) * 0.06;
          coreMaterial.color.setHex(0x059669); // Emerald
          coreMaterial.emissive.setHex(0x047857);
          innerMat.color.setHex(0x10b981);
          innerMat.emissive.setHex(0x059669);
          particleMaterial.color.setHex(0x34d399);
          ringMat1.color.setHex(0x10b981);
          ringMat2.color.setHex(0x34d399);
        } else if (currentState === 'error') {
          // Amber / Orange
          speedMultiplier = 0.8;
          pulseScale = 1.0 + Math.sin(elapsedTime * 3) * 0.04;
          coreMaterial.color.setHex(0xd97706);
          coreMaterial.emissive.setHex(0xb45309);
          innerMat.color.setHex(0xf59e0b);
          particleMaterial.color.setHex(0xfcd34d);
        } else {
          // Idle - Ocean Cyan / Sky Blue
          speedMultiplier = 1.0;
          pulseScale = 1.0 + Math.sin(elapsedTime * 2.2) * 0.04;
          coreMaterial.color.setHex(0x0284c7);
          coreMaterial.emissive.setHex(0x0369a1);
          innerMat.color.setHex(0x38bdf8);
          innerMat.emissive.setHex(0x0284c7);
          particleMaterial.color.setHex(0x67e8f9);
          ringMat1.color.setHex(0x38bdf8);
          ringMat2.color.setHex(0x0ea5e9);
        }

        coreMesh.scale.set(pulseScale, pulseScale, pulseScale);
        innerMesh.scale.set(pulseScale * 0.95, pulseScale * 0.95, pulseScale * 0.95);

        coreMesh.rotation.y += 0.005 * speedMultiplier;
        coreMesh.rotation.x += 0.003 * speedMultiplier;

        // Particle wave animation
        const positions = particleGeometry.attributes.position.array as Float32Array;
        for (let i = 0; i < particleCount; i++) {
          const idx = i * 3;
          const ox = particleOriginalPositions[idx];
          const oy = particleOriginalPositions[idx + 1];
          const oz = particleOriginalPositions[idx + 2];

          const wave = Math.sin(elapsedTime * 2.5 * speedMultiplier + i * 0.2) * 0.08;
          positions[idx] = ox + ox * wave;
          positions[idx + 1] = oy + oy * wave;
          positions[idx + 2] = oz + oz * wave;
        }
        particleGeometry.attributes.position.needsUpdate = true;
      }

      renderer.render(scene, camera);
    };

    animate();

    // Cleanup resources to prevent WebGL leaks
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      resizeObserver.disconnect();

      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }

      // Dispose geometries & materials
      coreGeometry.dispose();
      coreMaterial.dispose();
      innerGeo.dispose();
      innerMat.dispose();
      ringGeo1.dispose();
      ringMat1.dispose();
      ringGeo2.dispose();
      ringMat2.dispose();
      ringGeo3.dispose();
      ringMat3.dispose();
      particleGeometry.dispose();
      particleMaterial.dispose();
      renderer.dispose();
    };
  }, [interactive]);

  return (
    <div
      ref={containerRef}
      className={`relative flex items-center justify-center overflow-hidden select-none pointer-events-auto ${className}`}
      aria-label="3D Voice Assistant Visualizer"
    />
  );
};
