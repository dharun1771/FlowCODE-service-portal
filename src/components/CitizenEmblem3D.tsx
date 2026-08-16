import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface CitizenEmblem3DProps {
  size?: number;
  className?: string;
}

export const CitizenEmblem3D: React.FC<CitizenEmblem3DProps> = ({ size = 64, className = '' }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const animFrameId = useRef<number | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    const width = size;
    const height = size;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.z = 3.5;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    rendererRef.current = renderer;

    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.2);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xfacc15, 2.5);
    dirLight.position.set(3, 4, 3);
    scene.add(dirLight);

    // Outer Torus Ring
    const ringGeo = new THREE.TorusGeometry(0.9, 0.08, 16, 48);
    const goldMaterial = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      metalness: 0.9,
      roughness: 0.2,
      emissive: 0x0284c7,
      emissiveIntensity: 0.3
    });
    const ringMesh = new THREE.Mesh(ringGeo, goldMaterial);
    scene.add(ringMesh);

    // Inner Star / Octahedron
    const coreGeo = new THREE.OctahedronGeometry(0.55, 0);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      metalness: 0.8,
      roughness: 0.2,
      wireframe: true,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    scene.add(coreMesh);

    const animate = () => {
      ringMesh.rotation.y += 0.015;
      ringMesh.rotation.x += 0.008;
      coreMesh.rotation.y -= 0.02;
      coreMesh.rotation.z += 0.01;

      renderer.render(scene, camera);
      animFrameId.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      if (animFrameId.current) cancelAnimationFrame(animFrameId.current);
      renderer.dispose();
      ringGeo.dispose();
      goldMaterial.dispose();
      coreGeo.dispose();
      coreMat.dispose();
    };
  }, [size]);

  return <div ref={containerRef} className={`inline-block ${className}`} style={{ width: size, height: size }} />;
};
