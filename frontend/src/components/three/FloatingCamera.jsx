import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';

export default function FloatingCamera() {
  const cameraRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (cameraRef.current) {
      // Subtle pan tilt rot motions
      cameraRef.current.rotation.y = Math.sin(t * 0.4) * 0.15 + 0.3;
      cameraRef.current.rotation.x = Math.sin(t * 0.25) * 0.05;
    }
  });

  return (
    <Float speed={1.8} rotationIntensity={0.2} floatIntensity={0.5} position={[2.5, -0.5, 0]}>
      <group ref={cameraRef} scale={0.75}>
        {/* Matte Black Camera Body */}
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[1.6, 1.0, 0.8]} />
          <meshStandardMaterial color="#111112" roughness={0.6} metalness={0.8} />
        </mesh>

        {/* Top Handle grip */}
        <mesh position={[0, 0.6, 0]}>
          <boxGeometry args={[1.0, 0.15, 0.2]} />
          <meshStandardMaterial color="#222" roughness={0.5} />
        </mesh>
        <mesh position={[-0.4, 0.525, 0]}>
          <boxGeometry args={[0.15, 0.15, 0.15]} />
          <meshStandardMaterial color="#222" />
        </mesh>
        <mesh position={[0.4, 0.525, 0]}>
          <boxGeometry args={[0.15, 0.15, 0.15]} />
          <meshStandardMaterial color="#222" />
        </mesh>

        {/* Lens Barrel */}
        <mesh position={[0, 0, 0.7]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.42, 0.42, 0.7, 32]} />
          <meshStandardMaterial color="#1a1a1c" roughness={0.3} metalness={0.9} />
        </mesh>
        {/* Lens Rings */}
        <mesh position={[0, 0, 0.8]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.43, 0.43, 0.08, 32]} />
          <meshStandardMaterial color="#fc8806" roughness={0.5} />
        </mesh>
        <mesh position={[0, 0, 0.95]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.44, 0.44, 0.05, 32]} />
          <meshStandardMaterial color="#8E44AD" roughness={0.5} />
        </mesh>

        {/* Glossy Front Glass elements */}
        <mesh position={[0, 0, 1.06]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.38, 0.38, 0.02, 32]} />
          <meshStandardMaterial color="#5DE2F9" roughness={0.1} metalness={0.9} transparent opacity={0.65} />
        </mesh>

        {/* Viewfinder monitor */}
        <mesh position={[0.6, 0.3, -0.2]}>
          <boxGeometry args={[0.15, 0.4, 0.5]} />
          <meshStandardMaterial color="#151516" roughness={0.7} />
        </mesh>
        <mesh position={[0.68, 0.3, -0.2]}>
          <boxGeometry args={[0.02, 0.32, 0.42]} />
          <meshStandardMaterial color="#5DE2F9" emissive="#124E79" emissiveIntensity={0.5} roughness={0.2} />
        </mesh>

        {/* Matte Black Video Matte box flag */}
        <mesh position={[0, 0, 1.15]}>
          <boxGeometry args={[1.2, 0.9, 0.1]} />
          <meshStandardMaterial color="#0b0b0c" roughness={0.8} />
        </mesh>

        {/* Large side battery pack */}
        <mesh position={[-0.4, -0.1, -0.6]}>
          <boxGeometry args={[0.6, 0.6, 0.4]} />
          <meshStandardMaterial color="#2c2c2e" roughness={0.7} />
        </mesh>

        {/* Top mounted shotgun microphone */}
        <mesh position={[-0.3, 0.75, 0.2]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.08, 0.08, 0.7, 16]} />
          <meshStandardMaterial color="#080808" roughness={0.8} />
        </mesh>

        {/* Matte Black Heavy Tripod Stand Column */}
        <group position={[0, -2.1, 0]}>
          {/* Main vertical center tube */}
          <mesh position={[0, 0.8, 0]}>
            <cylinderGeometry args={[0.08, 0.08, 1.8, 16]} />
            <meshStandardMaterial color="#19191b" metalness={0.9} roughness={0.3} />
          </mesh>

          {/* Tripod fluid head joint */}
          <mesh position={[0, 1.6, 0]} rotation={[0, 0, 0]}>
            <cylinderGeometry args={[0.2, 0.2, 0.2, 24]} />
            <meshStandardMaterial color="#111112" metalness={0.9} roughness={0.2} />
          </mesh>
          <mesh position={[0, 1.6, 0]}>
            <sphereGeometry args={[0.18, 16, 16]} />
            <meshStandardMaterial color="#fc8806" metalness={0.8} />
          </mesh>

          {/* Tripod control pan bar */}
          <mesh position={[0.25, 1.45, -0.6]} rotation={[0.4, -0.2, 0]}>
            <cylinderGeometry args={[0.03, 0.03, 0.8, 12]} />
            <meshStandardMaterial color="#222" />
          </mesh>
          <mesh position={[0.25, 1.1, -0.9]} rotation={[0.4, -0.2, 0]}>
            <cylinderGeometry args={[0.04, 0.04, 0.2, 12]} />
            <meshStandardMaterial color="#fc8806" roughness={0.4} />
          </mesh>

          {/* Center collar locking rings */}
          <mesh position={[0, 1.3, 0]}>
            <cylinderGeometry args={[0.11, 0.11, 0.12, 16]} />
            <meshStandardMaterial color="#fc8806" roughness={0.5} />
          </mesh>
          <mesh position={[0, 0.7, 0]}>
            <cylinderGeometry args={[0.12, 0.12, 0.12, 16]} />
            <meshStandardMaterial color="#222" roughness={0.5} />
          </mesh>

          {/* Tripod Stand Legs (3 Spreads) */}
          {/* Leg 1 (Left-back) */}
          <mesh position={[-0.45, -0.1, -0.3]} rotation={[0.1, 0, 0.45]}>
            <cylinderGeometry args={[0.05, 0.035, 2.0, 12]} />
            <meshStandardMaterial color="#141416" metalness={0.9} roughness={0.4} />
          </mesh>
          {/* Leg 2 (Right-back) */}
          <mesh position={[0.45, -0.1, -0.3]} rotation={[0.1, 0, -0.45]}>
            <cylinderGeometry args={[0.05, 0.035, 2.0, 12]} />
            <meshStandardMaterial color="#141416" metalness={0.9} roughness={0.4} />
          </mesh>
          {/* Leg 3 (Front Spread) */}
          <mesh position={[0, -0.1, 0.55]} rotation={[-0.4, 0, 0]}>
            <cylinderGeometry args={[0.05, 0.035, 2.0, 12]} />
            <meshStandardMaterial color="#141416" metalness={0.9} roughness={0.4} />
          </mesh>
        </group>
      </group>
    </Float>
  );
}
