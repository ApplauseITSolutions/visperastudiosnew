import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const ParticleField = ({ count = 200 }) => {
  const mesh = useRef();
  
  // Setup initial particle positions
  const particles = useMemo(() => {
    const temp = [];
    for (let i = 0; i < count; i++) {
      const x = (Math.random() - 0.5) * 25;
      const y = (Math.random() - 0.5) * 25;
      const z = (Math.random() - 0.5) * 25;
      temp.push(new THREE.Vector3(x, y, z));
    }
    return temp;
  }, [count]);

  const dummy = useMemo(() => new THREE.Object3D(), []);

  // Animate particles on every frame
  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    
    particles.forEach((particle, i) => {
      // Create a gentle floating wave motion
      const t = time * 0.2 + i * 0.1;
      
      dummy.position.set(
        particle.x + Math.sin(t) * 1.5,
        particle.y + Math.cos(t * 1.2) * 1.5,
        particle.z + Math.sin(t * 0.8) * 1.5
      );
      
      // Pulse scale
      dummy.scale.setScalar(Math.sin(t * 2) * 0.5 + 0.5);
      
      dummy.updateMatrix();
      mesh.current.setMatrixAt(i, dummy.matrix);
    });
    
    mesh.current.instanceMatrix.needsUpdate = true;
    mesh.current.rotation.y = time * 0.05; // slowly rotate entire field
    mesh.current.rotation.x = time * 0.02;
  });

  return (
    <instancedMesh ref={mesh} args={[null, null, count]}>
      <sphereGeometry args={[0.04, 8, 8]} />
      <meshBasicMaterial color="#431C53" transparent opacity={0.6} />
    </instancedMesh>
  );
};

export default ParticleField;
