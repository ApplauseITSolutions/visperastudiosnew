import { useRef, useMemo, useEffect } from 'react';
import { useFrame, useLoader, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import heroBgImage from '../../assets/images/image.png';

export default function WaterRippleBackground() {
  const meshRef = useRef();
  const { viewport } = useThree();
  
  // Load texture
  const texture = useLoader(THREE.TextureLoader, heroBgImage);
  
  // Custom Shader Material uniforms
  const uniforms = useMemo(() => ({
    uTexture: { value: null },
    uMouse: { value: new THREE.Vector2(0.5, 0.5) },
    uTime: { value: 0 },
    uIntensity: { value: 0.0 },
    uResolution: { value: new THREE.Vector2(1, 1) },
    uImageResolution: { value: new THREE.Vector2(1, 1) },
    uZoom: { value: 1.0 }
  }), []);

  // Update texture and resolutions when loaded
  useEffect(() => {
    if (texture) {
      texture.minFilter = THREE.LinearFilter;
      texture.magFilter = THREE.LinearFilter;
      uniforms.uTexture.value = texture;
      if (texture.image) {
        uniforms.uImageResolution.value.set(texture.image.width, texture.image.height);
      }
    }
  }, [texture, uniforms]);

  const targetMouse = useRef(new THREE.Vector2(0.5, 0.5));
  const mouseIntensity = useRef(0.0);

  // Track mouse coordinates globally on the window
  useEffect(() => {
    const handleMouseMove = (e) => {
      const x = e.clientX / window.innerWidth;
      const y = 1.0 - (e.clientY / window.innerHeight); // Invert Y for WebGL
      
      targetMouse.current.set(x, y);
      
      // Instantly set intensity to max on mouse movement
      mouseIntensity.current = 1.0;
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useFrame((state) => {
    const { clock, size } = state;
    const t = clock.getElapsedTime();
    
    // Set time
    uniforms.uTime.value = t;
    
    // Set viewport resolution
    uniforms.uResolution.value.set(size.width, size.height);

    // Zoom oscillation
    uniforms.uZoom.value = 1.04 + Math.sin(t * 0.15) * 0.04;

    // Smoothly interpolate mouse position uniform
    uniforms.uMouse.value.lerp(targetMouse.current, 0.15);

    // Decay intensity back to 0.0 slowly
    mouseIntensity.current = THREE.MathUtils.lerp(mouseIntensity.current, 0.0, 0.05);
    uniforms.uIntensity.value = mouseIntensity.current;
  });

  const vertexShader = `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `;

  const fragmentShader = `
    uniform sampler2D uTexture;
    uniform vec2 uMouse;
    uniform float uTime;
    uniform float uIntensity;
    uniform vec2 uResolution;
    uniform vec2 uImageResolution;
    uniform float uZoom;
    varying vec2 vUv;

    void main() {
      // Calculate cover UV ratios (object-cover style)
      float imageAspect = uImageResolution.x / uImageResolution.y;
      float screenAspect = uResolution.x / uResolution.y;
      
      vec2 ratio = vec2(1.0);
      if (screenAspect > imageAspect) {
        ratio = vec2(1.0, imageAspect / screenAspect);
      } else {
        ratio = vec2(screenAspect / imageAspect, 1.0);
      }
      
      // Calculate distance to mouse in screen-space UV (ensures perfect cursor alignment)
      float dist = distance(vUv, uMouse);
      
      // Ripple displacement formula (multi-wave propagation)
      float ripple = sin(dist * 35.0 - uTime * 10.0) * 0.06 * uIntensity * exp(-dist * 2.0);
      
      // Center, scale, and zoom the texture coordinates
      vec2 uv = (vUv - 0.5) * ratio / uZoom + 0.5;
      
      // Ambient slow-rolling ocean waves
      float ambientWave = sin(uv.x * 6.0 + uTime * 0.6) * cos(uv.y * 6.0 + uTime * 0.6) * 0.003;
      
      // Safe displacement using direction vector (prevents division by zero NaN errors)
      vec2 dir = vUv - uMouse;
      float len = length(dir);
      vec2 displacedUv = uv + (dir / (len + 0.0001)) * ripple + vec2(ambientWave);
      
      // Bound check UVs
      displacedUv = clamp(displacedUv, 0.001, 0.999);
      
      gl_FragColor = texture2D(uTexture, displacedUv);
    }
  `;

  return (
    <mesh ref={meshRef}>
      <planeGeometry args={[viewport.width, viewport.height]} />
      <shaderMaterial
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        depthWrite={false}
        depthTest={false}
      />
    </mesh>
  );
}
