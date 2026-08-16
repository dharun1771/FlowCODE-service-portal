import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface AudioOrb3DProps {
  state: 'idle' | 'listening' | 'processing' | 'success' | 'error';
  isSpeaking?: boolean;
  className?: string;
}

export const AudioOrb3D: React.FC<AudioOrb3DProps> = ({ state, isSpeaking = false, className = '' }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const animFrameId = useRef<number | null>(null);
  const orbMeshRef = useRef<THREE.Mesh | null>(null);
  const innerMeshRef = useRef<THREE.Mesh | null>(null);
  const particlesRef = useRef<THREE.Points | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    const width = container.clientWidth || 240;
    const height = container.clientHeight || 240;

    // Scene
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    // Camera
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 4.2;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    rendererRef.current = renderer;

    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0x38bdf8, 2, 50);
    pointLight.position.set(5, 5, 5);
    scene.add(pointLight);

    const pointLight2 = new THREE.PointLight(0x818cf8, 1.5, 50);
    pointLight2.position.set(-5, -5, 3);
    scene.add(pointLight2);

    // Outer Wireframe Sphere
    const geometry = new THREE.IcosahedronGeometry(1.3, 3);
    const material = new THREE.MeshStandardMaterial({
      color: 0x0284c7,
      wireframe: true,
      transparent: true,
      opacity: 0.85,
      roughness: 0.2,
      metalness: 0.8,
    });
    const orbMesh = new THREE.Mesh(geometry, material);
    scene.add(orbMesh);
    orbMeshRef.current = orbMesh;

    // Inner Glowing Core Sphere
    const innerGeometry = new THREE.SphereGeometry(0.85, 32, 32);
    const innerMaterial = new THREE.MeshStandardMaterial({
      color: 0x0369a1,
      roughness: 0.1,
      metalness: 0.9,
      emissive: 0x0284c7,
      emissiveIntensity: 0.5,
    });
    const innerMesh = new THREE.Mesh(innerGeometry, innerMaterial);
    scene.add(innerMesh);
    innerMeshRef.current = innerMesh;

    // Ambient floating particles
    const particleCount = 70;
    const particleGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount * 3; i += 3) {
      const radius = 1.6 + Math.random() * 0.8;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);

      positions[i] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i + 2] = radius * Math.cos(phi);
    }

    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particleMaterial = new THREE.PointsMaterial({
      color: 0x7dd3fc,
      size: 0.045,
      transparent: true,
      opacity: 0.8,
    });
    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);
    particlesRef.current = particles;

    let time = 0;

    const animate = () => {
      time += 0.02;

      let speedMultiplier = 1;
      let scaleTarget = 1;

      if (state === 'listening') {
        speedMultiplier = 3.2;
        scaleTarget = 1.15 + Math.sin(time * 6) * 0.08;
      } else if (state === 'processing') {
        speedMultiplier = 2.5;
        scaleTarget = 1.05 + Math.sin(time * 4) * 0.05;
      } else if (isSpeaking) {
        speedMultiplier = 2.8;
        scaleTarget = 1.1 + Math.sin(time * 5) * 0.07;
      }

      if (orbMeshRef.current) {
        orbMeshRef.current.rotation.x += 0.008 * speedMultiplier;
        orbMeshRef.current.rotation.y += 0.012 * speedMultiplier;
        orbMeshRef.current.scale.lerp(new THREE.Vector3(scaleTarget, scaleTarget, scaleTarget), 0.1);
      }

      if (innerMeshRef.current) {
        innerMeshRef.current.rotation.x -= 0.005 * speedMultiplier;
        innerMeshRef.current.rotation.y -= 0.009 * speedMultiplier;
      }

      if (particlesRef.current) {
        particlesRef.current.rotation.y += 0.004 * speedMultiplier;
        particlesRef.current.rotation.z += 0.002 * speedMultiplier;
      }

      renderer.render(scene, camera);
      animFrameId.current = requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      if (!containerRef.current || !rendererRef.current) return;
      const newWidth = containerRef.current.clientWidth || 240;
      const newHeight = containerRef.current.clientHeight || 240;
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      rendererRef.current.setSize(newWidth, newHeight);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (animFrameId.current) cancelAnimationFrame(animFrameId.current);
      renderer.dispose();
      geometry.dispose();
      material.dispose();
      innerGeometry.dispose();
      innerMaterial.dispose();
      particleGeometry.dispose();
      particleMaterial.dispose();
    };
  }, []);

  // Update dynamic colors based on state
  useEffect(() => {
    if (!orbMeshRef.current || !innerMeshRef.current) return;

    const orbMat = orbMeshRef.current.material as THREE.MeshStandardMaterial;
    const innerMat = innerMeshRef.current.material as THREE.MeshStandardMaterial;

    if (state === 'listening') {
      orbMat.color.setHex(0xef4444); // Red/Orange pulse
      innerMat.emissive.setHex(0xdc2626);
      innerMat.emissiveIntensity = 0.9;
    } else if (state === 'processing') {
      orbMat.color.setHex(0xf59e0b); // Amber
      innerMat.emissive.setHex(0xd97706);
      innerMat.emissiveIntensity = 0.8;
    } else if (state === 'success' || isSpeaking) {
      orbMat.color.setHex(0x10b981); // Emerald Green
      innerMat.emissive.setHex(0x059669);
      innerMat.emissiveIntensity = 0.7;
    } else if (state === 'error') {
      orbMat.color.setHex(0xf43f5e); // Rose
      innerMat.emissive.setHex(0xe11d48);
      innerMat.emissiveIntensity = 0.8;
    } else {
      orbMat.color.setHex(0x0284c7); // Sky Blue
      innerMat.emissive.setHex(0x0284c7);
      innerMat.emissiveIntensity = 0.4;
    }
  }, [state, isSpeaking]);

  return (
    <div
      ref={containerRef}
      className={`w-full h-full min-w-[180px] min-h-[180px] flex items-center justify-center relative cursor-pointer ${className}`}
      title="3D Voice Resonance Orb"
    />
  );
};
