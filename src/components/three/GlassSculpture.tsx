import { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float } from '@react-three/drei';
import { useReducedMotion } from 'framer-motion';
import * as THREE from 'three';

function SculptureGeometry({ reduceMotion }: { reduceMotion: boolean }) {
  const sculpture = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (!sculpture.current || reduceMotion) return;

    sculpture.current.rotation.y += delta * 0.12;
    sculpture.current.rotation.x = THREE.MathUtils.damp(
      sculpture.current.rotation.x,
      state.pointer.y * 0.16,
      3,
      delta,
    );
    sculpture.current.rotation.z = THREE.MathUtils.damp(
      sculpture.current.rotation.z,
      -state.pointer.x * 0.12,
      3,
      delta,
    );
  });

  return (
    <Float
      speed={reduceMotion ? 0 : 1.1}
      rotationIntensity={reduceMotion ? 0 : 0.12}
      floatIntensity={reduceMotion ? 0 : 0.28}
    >
      <group ref={sculpture}>
        <mesh rotation={[0.35, 0.15, 0.2]}>
          <torusKnotGeometry args={[0.86, 0.245, 180, 28, 2, 3]} />
          <meshPhysicalMaterial
            color="#dce5ff"
            metalness={0.08}
            roughness={0.12}
            transmission={0.88}
            thickness={1.25}
            ior={1.28}
            clearcoat={1}
            clearcoatRoughness={0.08}
            envMapIntensity={1.1}
          />
        </mesh>

        <mesh position={[1.03, 0.72, -0.42]} scale={0.27}>
          <icosahedronGeometry args={[1, 2]} />
          <meshPhysicalMaterial
            color="#aebcff"
            metalness={0.28}
            roughness={0.16}
            transmission={0.55}
            thickness={0.8}
            clearcoat={1}
          />
        </mesh>

        <mesh position={[-1.06, -0.62, 0.15]} scale={0.17}>
          <sphereGeometry args={[1, 40, 40]} />
          <meshPhysicalMaterial
            color="#788df1"
            metalness={0.48}
            roughness={0.14}
            clearcoat={1}
          />
        </mesh>

        <mesh rotation={[0.82, 0.38, -0.46]}>
          <torusGeometry args={[1.43, 0.014, 12, 150]} />
          <meshStandardMaterial color="#8193e7" metalness={0.88} roughness={0.2} />
        </mesh>

        <mesh rotation={[1.2, -0.3, 0.62]}>
          <torusGeometry args={[1.62, 0.008, 10, 150]} />
          <meshStandardMaterial color="#c1cafa" metalness={0.7} roughness={0.25} />
        </mesh>
      </group>
    </Float>
  );
}

function SculptureFallback() {
  return <div className="sculpture-fallback" aria-hidden="true"><span /></div>;
}

export default function GlassSculpture() {
  const reduceMotion = useReducedMotion() ?? false;

  return (
    <div className="sculpture-stage" aria-label="Abstract glass sculpture, gently rotating in three dimensions" role="img">
      <div className="sculpture-halo" />
      <Canvas
        camera={{ position: [0, 0, 5.2], fov: 39 }}
        dpr={[1, 1.35]}
        gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }}
        fallback={<SculptureFallback />}
      >
        <ambientLight intensity={1.25} />
        <hemisphereLight args={['#ffffff', '#c6d0ff', 1.1]} />
        <directionalLight position={[4, 5, 5]} intensity={2.4} color="#ffffff" />
        <pointLight position={[-4, 1, 3]} intensity={2.1} color="#a9baff" />
        <pointLight position={[1, -3, -2]} intensity={1.4} color="#f0dfff" />
        <Environment resolution={128}>
          <mesh scale={80}>
            <sphereGeometry args={[1, 24, 24]} />
            <meshBasicMaterial color="#cbd5ff" side={THREE.BackSide} />
          </mesh>
          <mesh position={[0, 5, -9]} rotation={[0, 0, 0]}>
            <planeGeometry args={[13, 7]} />
            <meshBasicMaterial color="#ffffff" />
          </mesh>
          <mesh position={[-8, -1, 1]} rotation={[0, Math.PI / 2, 0]}>
            <planeGeometry args={[7, 4]} />
            <meshBasicMaterial color="#aabaff" />
          </mesh>
        </Environment>
        <Suspense fallback={null}>
          <SculptureGeometry reduceMotion={reduceMotion} />
        </Suspense>
      </Canvas>
    </div>
  );
}
