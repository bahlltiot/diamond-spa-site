import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useReducedMotion } from '../../hooks/useReducedMotion';

function createDiamondGeometry() {
  const segments = 8;
  const tableY = 0.74;
  const tableR = 0.72;
  const girdleY = 0.28;
  const girdleR = 1.58;
  const culetY = -1.7;
  const positions: number[] = [];
  const indices: number[] = [];

  const pushVertex = (x: number, y: number, z: number) => {
    positions.push(x, y, z);
    return positions.length / 3 - 1;
  };

  const table: number[] = [];
  const girdleTop: number[] = [];
  const girdleBottom: number[] = [];

  for (let i = 0; i < segments; i += 1) {
    const a = (i / segments) * Math.PI * 2;
    const x = Math.cos(a);
    const z = Math.sin(a);
    table.push(pushVertex(x * tableR, tableY, z * tableR));
    girdleTop.push(pushVertex(x * girdleR, girdleY, z * girdleR));
    const aMid = ((i + 0.5) / segments) * Math.PI * 2;
    girdleBottom.push(pushVertex(Math.cos(aMid) * girdleR * 0.98, girdleY - 0.08, Math.sin(aMid) * girdleR * 0.98));
  }

  const tableCenter = pushVertex(0, tableY, 0);
  const culet = pushVertex(0, culetY, 0);

  for (let i = 0; i < segments; i += 1) {
    const next = (i + 1) % segments;
    indices.push(tableCenter, table[i], table[next]);
    indices.push(table[i], girdleTop[i], table[next]);
    indices.push(table[next], girdleTop[i], girdleTop[next]);
    indices.push(girdleTop[i], girdleBottom[i], girdleTop[next]);
    indices.push(girdleTop[next], girdleBottom[i], girdleBottom[next]);
    indices.push(girdleBottom[i], culet, girdleBottom[next]);
    indices.push(girdleTop[i], culet, girdleBottom[i]);
    indices.push(girdleTop[next], girdleBottom[next], culet);
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  geometry.translate(0, 0.12, 0);
  return geometry;
}

function Diamond({ reduced }: { reduced: boolean }) {
  const group = useRef<THREE.Group>(null);
  const glow = useRef<THREE.Mesh>(null);
  const halo = useRef<THREE.Mesh>(null);
  const points = useRef<THREE.Points>(null);
  const sparkles = useRef<THREE.Points>(null);
  const pointer = useRef({ x: 0, y: 0, tx: 0, ty: 0 });

  const geometry = useMemo(() => createDiamondGeometry(), []);
  const edges = useMemo(() => new THREE.EdgesGeometry(geometry, 10), [geometry]);

  const dustGeometry = useMemo(() => {
    const count = 120;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      const i3 = i * 3;
      const radius = 2.6 + Math.random() * 4.2;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i3 + 1] = (Math.random() - 0.5) * 5.8;
      positions[i3 + 2] = radius * Math.cos(phi) * 0.35;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return g;
  }, []);

  const sparkleGeometry = useMemo(() => {
    const count = 28;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      const a = (i / count) * Math.PI * 2;
      const r = 1.9 + (i % 3) * 0.35;
      positions[i * 3] = Math.cos(a) * r;
      positions[i * 3 + 1] = (Math.sin(a * 2) * 0.8) + 0.2;
      positions[i * 3 + 2] = Math.sin(a) * 0.5;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return g;
  }, []);

  useEffect(() => {
    const onPointer = (event: PointerEvent) => {
      pointer.current.tx = (event.clientX / window.innerWidth - 0.5) * 0.8;
      pointer.current.ty = (event.clientY / window.innerHeight - 0.5) * 0.5;
    };
    window.addEventListener('pointermove', onPointer, { passive: true });
    return () => window.removeEventListener('pointermove', onPointer);
  }, []);

  useEffect(() => {
    return () => {
      geometry.dispose();
      edges.dispose();
      dustGeometry.dispose();
      sparkleGeometry.dispose();
    };
  }, [geometry, edges, dustGeometry, sparkleGeometry]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const p = pointer.current;
    p.x += (p.tx - p.x) * 0.03;
    p.y += (p.ty - p.y) * 0.03;

    if (group.current) {
      group.current.rotation.y = (reduced ? 0.45 : t * 0.16) + p.x;
      group.current.rotation.x = 0.16 + (reduced ? 0 : Math.sin(t * 0.32) * 0.06) + p.y * 0.25;
      group.current.position.y = reduced ? 0 : Math.sin(t * 0.75) * 0.07;
    }
    if (glow.current) {
      const s = 1 + (reduced ? 0 : Math.sin(t * 1.1) * 0.04);
      glow.current.scale.setScalar(s);
    }
    if (halo.current) {
      halo.current.rotation.z = t * 0.04;
      const mat = halo.current.material as THREE.MeshBasicMaterial;
      mat.opacity = 0.07 + (reduced ? 0 : (Math.sin(t * 0.9) + 1) * 0.015);
    }
    if (points.current) {
      points.current.rotation.y = reduced ? 0 : t * 0.018;
      points.current.position.y = reduced ? 0 : Math.sin(t * 0.35) * 0.05;
    }
    if (sparkles.current) {
      sparkles.current.rotation.y = reduced ? 0 : -t * 0.06;
      sparkles.current.rotation.z = reduced ? 0 : Math.sin(t * 0.2) * 0.05;
      const mat = sparkles.current.material as THREE.PointsMaterial;
      mat.opacity = 0.35 + (reduced ? 0 : (Math.sin(t * 1.4) + 1) * 0.18);
    }
  });

  return (
    <>
      <ambientLight color="#fff6ea" intensity={0.6} />
      <directionalLight color="#f4dfc2" intensity={2.6} position={[5, 6, 6]} />
      <directionalLight color="#d7e5ff" intensity={0.7} position={[-6, 2, 4]} />
      <pointLight color="#d8bc8a" intensity={1.8} distance={40} position={[-5, -2, 5]} />
      <pointLight color="#fff8ef" intensity={1.2} distance={30} position={[2, -4, -4]} />
      <pointLight color="#ffffff" intensity={0.8} distance={20} position={[0, 2.5, 3]} />

      <group ref={group}>
        <mesh geometry={geometry} rotation={[0, Math.PI / 8, 0]}>
          <meshPhysicalMaterial
            color="#f7f1e8"
            metalness={0.02}
            roughness={0.04}
            transmission={0.22}
            transparent
            opacity={0.96}
            clearcoat={1}
            clearcoatRoughness={0.08}
            reflectivity={1}
            ior={2.2}
            specularIntensity={1.2}
            specularColor="#fffaf2"
            emissive="#d8c5a2"
            emissiveIntensity={0.12}
            envMapIntensity={1}
          />
        </mesh>
        <lineSegments geometry={edges} rotation={[0, Math.PI / 8, 0]}>
          <lineBasicMaterial color="#efe2c8" transparent opacity={0.65} />
        </lineSegments>
        <mesh ref={glow}>
          <sphereGeometry args={[0.95, 32, 32]} />
          <meshBasicMaterial color="#e8d6b8" transparent opacity={0.07} />
        </mesh>
      </group>

      <mesh ref={halo} rotation={[Math.PI / 2.4, 0, 0]} position={[0, -0.1, 0]}>
        <torusGeometry args={[2.1, 0.008, 16, 120]} />
        <meshBasicMaterial color="#d9c7a6" transparent opacity={0.08} />
      </mesh>

      <points ref={sparkles} geometry={sparkleGeometry}>
        <pointsMaterial color="#f6ead8" size={0.028} transparent opacity={0.5} sizeAttenuation />
      </points>

      <points ref={points} geometry={dustGeometry}>
        <pointsMaterial color="#eadcc4" size={0.016} transparent opacity={0.7} sizeAttenuation />
      </points>
    </>
  );
}

export function HeroScene() {
  const reduced = useReducedMotion();

  return (
    <div className="hero__scene" aria-hidden="true">
      <Canvas
        dpr={[1, 1.8]}
        camera={{ position: [0, 0.08, 7.4], fov: 40, near: 0.1, far: 100 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        frameloop={reduced ? 'demand' : 'always'}
      >
        <Diamond reduced={reduced} />
      </Canvas>
    </div>
  );
}
