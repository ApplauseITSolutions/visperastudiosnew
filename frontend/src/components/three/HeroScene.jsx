import { Canvas } from '@react-three/fiber';
import ParticleField from './ParticleField';
import WaterRippleCanvas from './WaterRippleCanvas';

const HeroScene = () => {
  return (
    <div className="absolute inset-0 z-0">
      {/* High-performance raw WebGL Water Ripple background */}
      <WaterRippleCanvas />

      {/* Particle field overlay */}
      <Canvas 
        camera={{ position: [0, 0, 10] }}
        gl={{ alpha: true }}
        dpr={[1, 1.5]}
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0);
        }}
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1.5} color="#fc8806" />
        <ParticleField count={100} />
      </Canvas>
    </div>
  );
};

export default HeroScene;
