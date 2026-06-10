import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function Particles({ count = 500, mouse }: { count?: number; mouse: React.MutableRefObject<{ x: number; y: number }> }) {
  const meshRef = useRef<THREE.Points>(null);
  const particles = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const velocities: number[] = [];
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10;
      sizes[i] = Math.random() * 2 + 0.5;
      velocities.push(
        (Math.random() - 0.5) * 0.01,
        (Math.random() - 0.5) * 0.01,
        (Math.random() - 0.5) * 0.005
      );
    }
    return { positions, sizes, velocities };
  }, [count]);

  useFrame(() => {
    if (!meshRef.current) return;
    const pos = meshRef.current.geometry.attributes.position;
    const posArray = pos.array as Float32Array;
    for (let i = 0; i < count; i++) {
      posArray[i * 3] += particles.velocities[i * 3];
      posArray[i * 3 + 1] += particles.velocities[i * 3 + 1];
      posArray[i * 3 + 2] += particles.velocities[i * 3 + 2];
      // Wrap around
      if (Math.abs(posArray[i * 3]) > 10) posArray[i * 3] *= -0.9;
      if (Math.abs(posArray[i * 3 + 1]) > 10) posArray[i * 3 + 1] *= -0.9;
      if (Math.abs(posArray[i * 3 + 2]) > 5) posArray[i * 3 + 2] *= -0.9;
    }
    pos.needsUpdate = true;
  });

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={particles.positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-size"
          count={count}
          array={particles.sizes}
          itemSize={1}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.03}
        color="#00d4ff"
        transparent
        opacity={0.6}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function FloatingGeometry() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y = clock.getElapsedTime() * 0.05;
    groupRef.current.rotation.x = Math.sin(clock.getElapsedTime() * 0.03) * 0.1;
  });

  return (
    <group ref={groupRef}>
      <mesh position={[4, 2, -3]}>
        <icosahedronGeometry args={[0.5, 0]} />
        <meshStandardMaterial
          color="#0a3a4a"
          wireframe
          transparent
          opacity={0.3}
        />
      </mesh>
      <mesh position={[-3, -2, -2]}>
        <octahedronGeometry args={[0.4, 0]} />
        <meshStandardMaterial
          color="#0a3a4a"
          wireframe
          transparent
          opacity={0.3}
        />
      </mesh>
      <mesh position={[2, -3, -4]}>
        <tetrahedronGeometry args={[0.6, 0]} />
        <meshStandardMaterial
          color="#0a3a4a"
          wireframe
          transparent
          opacity={0.3}
        />
      </mesh>
      <mesh position={[-4, 1, -3]}>
        <dodecahedronGeometry args={[0.35, 0]} />
        <meshStandardMaterial
          color="#0a3a4a"
          wireframe
          transparent
          opacity={0.3}
        />
      </mesh>
    </group>
  );
}

function MouseLight({ mouse }: { mouse: React.MutableRefObject<{ x: number; y: number }> }) {
  const lightRef = useRef<THREE.PointLight>(null);

  useFrame(() => {
    if (!lightRef.current) return;
    lightRef.current.position.x = mouse.current.x * 5;
    lightRef.current.position.y = mouse.current.y * 5;
  });

  return <pointLight ref={lightRef} color="#00d4ff" intensity={0.5} distance={10} />;
}

export function ParticleBackground() {
  const mouseRef = useRef({ x: 0, y: 0 });

  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 75 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
        onPointerMove={(e) => {
          mouseRef.current.x = e.clientX / window.innerWidth * 2 - 1;
          mouseRef.current.y = -(e.clientY / window.innerHeight * 2 - 1);
        }}
      >
        <ambientLight intensity={0.1} />
        <pointLight position={[0, 0, 3]} color="#ffffff" intensity={0.3} />
        <MouseLight mouse={mouseRef} />
        <Particles count={300} mouse={mouseRef} />
        <FloatingGeometry />
        <fog attach="fog" args={['#050507', 8, 20]} />
      </Canvas>
    </div>
  );
}
