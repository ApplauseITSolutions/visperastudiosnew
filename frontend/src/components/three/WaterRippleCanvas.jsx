import { useEffect, useRef } from 'react';
import heroBgImage from '../../assets/images/image.png';

const MAX_RIPPLES = 20;

export default function WaterRippleCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
    if (!gl) {
      console.error('WebGL not supported');
      return;
    }

    let animationFrameId;
    let isDestroyed = false;

    // Mouse movement state
    const mouse = {
      x: 0.5,
      y: 0.5,
      lastX: 0.5,
      lastY: 0.5,
      lastTime: performance.now()
    };

    // Array of active ripples: each has { x, y, vx, vy, age, intensity }
    const ripples = Array.from({ length: MAX_RIPPLES }, () => ({
      x: 0.0,
      y: 0.0,
      vx: 0.0,
      vy: 0.0,
      age: 0.0,
      intensity: 0.0
    }));
    let rippleIndex = 0;

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = 1.0 - (e.clientY - rect.top) / rect.height; // Invert Y for WebGL

      const now = performance.now();
      const dt = Math.max(1, now - mouse.lastTime);

      // Calculate velocity
      const dx = x - mouse.lastX;
      const dy = y - mouse.lastY;
      const speed = Math.sqrt(dx * dx + dy * dy);

      if (speed > 0.002) {
        // Normalize direction and scale by velocity/speed
        const vx = (dx / dt) * 15.0;
        const vy = (dy / dt) * 15.0;

        // Emit new ripple
        const r = ripples[rippleIndex];
        r.x = x;
        r.y = y;
        r.vx = vx;
        r.vy = vy;
        r.age = 0.0;
        r.intensity = Math.min(1.5, speed * 25.0); // Intensity proportional to mouse speed

        rippleIndex = (rippleIndex + 1) % MAX_RIPPLES;
      }

      mouse.x = x;
      mouse.y = y;
      mouse.lastX = x;
      mouse.lastY = y;
      mouse.lastTime = now;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Vertex Shader
    const vsSource = `
      attribute vec2 aPosition;
      varying vec2 vUv;
      void main() {
        vUv = aPosition * 0.5 + 0.5;
        gl_Position = vec4(aPosition, 0.0, 1.0);
      }
    `;

    // Fragment Shader with multi-point flowmap trail simulation
    const fsSource = `
      precision mediump float;
      varying vec2 vUv;
      
      uniform sampler2D uTexture;
      uniform float uTime;
      uniform vec2 uResolution;
      uniform vec2 uImageResolution;

      // Ripples uniform arrays
      uniform vec4 uRipplePosDir[${MAX_RIPPLES}]; // xy: position, zw: velocity/direction
      uniform vec2 uRippleParams[${MAX_RIPPLES}]; // x: intensity, y: normalized age (0 to 1)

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
        
        // Accumulate flow/distortion vectors from all active ripples
        vec2 flow = vec2(0.0);
        
        for (int i = 0; i < ${MAX_RIPPLES}; i++) {
          vec4 posDir = uRipplePosDir[i];
          vec2 params = uRippleParams[i];
          
          float intensity = params.x;
          float age = params.y;
          
          if (intensity > 0.0) {
            vec2 rPos = posDir.xy;
            vec2 rDir = posDir.zw;
            
            // Normalized distance vector to current fragment
            vec2 distVec = vUv - rPos;
            float dist = length(distVec);
            
            // Influence radius: expands slightly as the ripple ages
            float radius = 0.08 + age * 0.12;
            
            if (dist < radius) {
              // Smooth dampening factor towards the edge of the ripple
              float progress = dist / radius;
              float falloff = sin(progress * 3.14159); // Peak influence in middle
              
              // Dynamic trail wave oscillation
              float wave = sin(dist * 50.0 - age * 15.0) * falloff;
              
              // Displace in direction of mouse velocity/movement direction
              vec2 displacement = rDir * wave * intensity * (1.0 - age);
              flow += displacement;
            }
          }
        }
        
        // Scale and center texture coordinates
        float zoom = 1.03 + sin(uTime * 0.15) * 0.03;
        vec2 uv = (vUv - 0.5) * ratio / zoom + 0.5;
        
        // Add ambient liquid wave motion
        float ambientWave = sin(uv.x * 6.0 + uTime * 0.5) * cos(uv.y * 6.0 + uTime * 0.5) * 0.002;
        
        // Displace and clamp coordinate
        vec2 displacedUv = uv + flow + vec2(ambientWave);
        displacedUv = clamp(displacedUv, 0.001, 0.999);
        
        gl_FragColor = texture2D(uTexture, displacedUv);
      }
    `;

    // Helper to compile shaders
    const compileShader = (source, type) => {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        console.error('Shader compilation error:', gl.getShaderInfoLog(shader));
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vs = compileShader(vsSource, gl.VERTEX_SHADER);
    const fs = compileShader(fsSource, gl.FRAGMENT_SHADER);
    if (!vs || !fs) return;

    // Create program
    const program = gl.createProgram();
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error('Program link error:', gl.getProgramInfoLog(program));
      return;
    }

    gl.useProgram(program);

    // Look up uniforms
    const uTextureLoc = gl.getUniformLocation(program, 'uTexture');
    const uTimeLoc = gl.getUniformLocation(program, 'uTime');
    const uResolutionLoc = gl.getUniformLocation(program, 'uResolution');
    const uImageResolutionLoc = gl.getUniformLocation(program, 'uImageResolution');

    // Look up arrays of uniforms
    const uRipplePosDirLocs = [];
    const uRippleParamsLocs = [];
    for (let i = 0; i < MAX_RIPPLES; i++) {
      uRipplePosDirLocs.push(gl.getUniformLocation(program, `uRipplePosDir[${i}]`));
      uRippleParamsLocs.push(gl.getUniformLocation(program, `uRippleParams[${i}]`));
    }

    // Create quad vertices buffer
    const vertices = new Float32Array([
      -1, -1,
       1, -1,
      -1,  1,
      -1,  1,
       1, -1,
       1,  1,
    ]);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);

    const aPositionLoc = gl.getAttribLocation(program, 'aPosition');
    gl.enableVertexAttribArray(aPositionLoc);
    gl.vertexAttribPointer(aPositionLoc, 2, gl.FLOAT, false, 0, 0);

    // Load Image as Texture
    const image = new Image();
    let textureLoaded = false;
    const texture = gl.createTexture();

    image.onload = () => {
      if (isDestroyed) return;
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      textureLoaded = true;
    };
    image.src = heroBgImage;

    // Resize Handler
    const resize = () => {
      if (!canvas || isDestroyed) return;
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        gl.viewport(0, 0, width, height);
      }
    };
    resize();
    window.addEventListener('resize', resize);

    const startTime = performance.now();

    // Render loop
    const render = () => {
      if (isDestroyed) return;

      resize();

      const time = (performance.now() - startTime) / 1000.0;

      // Update ripples lifecycle
      for (let i = 0; i < MAX_RIPPLES; i++) {
        const r = ripples[i];
        if (r.intensity > 0.0) {
          r.age += 0.015; // Age accumulation rate
          if (r.age >= 1.0) {
            r.intensity = 0.0;
            r.age = 0.0;
          }
        }
      }

      // Clear color
      gl.clearColor(0.05, 0.05, 0.07, 1.0);
      gl.clear(gl.COLOR_BUFFER_BIT);

      if (textureLoaded) {
        gl.useProgram(program);

        // Bind texture
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, texture);
        gl.uniform1i(uTextureLoc, 0);

        // Set scalar/vector uniforms
        gl.uniform1f(uTimeLoc, time);
        gl.uniform2f(uResolutionLoc, canvas.width, canvas.height);
        gl.uniform2f(uImageResolutionLoc, image.naturalWidth, image.naturalHeight);

        // Set arrays of uniforms
        for (let i = 0; i < MAX_RIPPLES; i++) {
          const r = ripples[i];
          gl.uniform4f(uRipplePosDirLocs[i], r.x, r.y, r.vx, r.vy);
          gl.uniform2f(uRippleParamsLocs[i], r.intensity, r.age);
        }

        // Draw
        gl.drawArrays(gl.TRIANGLES, 0, 6);
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    // Cleanup
    return () => {
      isDestroyed = true;
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', resize);
      
      if (gl) {
        gl.deleteBuffer(buffer);
        gl.deleteTexture(texture);
        gl.deleteProgram(program);
        gl.deleteShader(vs);
        gl.deleteShader(fs);
      }
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      className="absolute inset-0 w-full h-full object-cover pointer-events-none" 
      style={{ mixBlendMode: 'normal' }}
    />
  );
}
