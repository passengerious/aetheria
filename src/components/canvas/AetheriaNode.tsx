'use client';

import { Canvas } from '@react-three/fiber';
import { Sparkles, Float, Sphere, Torus, TorusKnot, Icosahedron } from '@react-three/drei';
import * as THREE from 'three';

interface NodeProps {
  baseColor: string;
  speed: number;
  distort: number;
  geometry: string;
  scaleVector: [number, number, number]; 
}

function SceneCore({ baseColor, speed, distort, geometry, scaleVector }: NodeProps) {
  const vibrantColor = new THREE.Color(baseColor);
  
  const renderShape = () => {
    const materialProps = {
      color: vibrantColor,
      emissive: vibrantColor,
      emissiveIntensity: 2.5,
      transparent: true,
      opacity: 0.7,
      wireframe: true,
    };

    // Обчислюємо фінальний вектор масштабу
    // Поєднуємо пропорції від AI (scaleVector) та загальний роздув (distort)
    const finalScale: [number, number, number] = [
      scaleVector[0] * (1.2 + distort * 0.5),
      scaleVector[1] * (1.2 + distort * 0.5),
      scaleVector[2] * (1.2 + distort * 0.5)
    ];

    // Вибір форми з застосуванням вектора масштабування
    switch (geometry) {
      case 'knot':
        return (
          <TorusKnot args={[1, 0.3, 128, 16]} scale={finalScale}>
            <meshStandardMaterial {...materialProps} />
          </TorusKnot>
        );
      case 'torus':
        return (
          <Torus args={[1.2, 0.4, 16, 100]} scale={finalScale}>
            <meshStandardMaterial {...materialProps} />
          </Torus>
        );
      case 'blob':
        return (
          <Icosahedron args={[1.3, 4]} scale={finalScale}>
            <meshStandardMaterial {...materialProps} />
          </Icosahedron>
        );
      default:
        return (
          <Sphere args={[1.4, 32, 32]} scale={finalScale}>
            <meshStandardMaterial {...materialProps} />
          </Sphere>
        );
    }
  };

  return (
    <>
      <Sparkles 
        count={300} 
        // Частинки також підлаштовуються під загальний масштаб середовища
        scale={[10 * scaleVector[0], 10 * scaleVector[1], 10 * scaleVector[2]]} 
        size={3} 
        speed={speed * 0.7} 
        color={vibrantColor} 
        opacity={1} 
      />
      <Float speed={(speed + 0.2) * 2} rotationIntensity={1 + distort} floatIntensity={1}>
        {renderShape()}
      </Float>
    </>
  );
}

export default function AetheriaNode({ baseColor, speed, distort, geometry, scaleVector }: NodeProps) {
  return (
    <div className="w-full h-[600px] relative overflow-hidden flex items-center justify-center">
      <div 
        className="absolute w-full h-full opacity-40 transition-all duration-1000"
        style={{ 
          background: `radial-gradient(circle, ${baseColor} 0%, transparent 80%)`,
          filter: 'blur(50px)'
        }}
      />
      
      <Canvas 
        camera={{ position: [0, 0, 5] }} 
        dpr={1} 
        gl={{ antialias: false, powerPreference: "high-performance" }}
      >
        <color attach="background" args={['#02040a']} />
        
        <SceneCore 
          baseColor={baseColor} 
          speed={speed} 
          distort={distort} 
          geometry={geometry || 'sphere'} 
          scaleVector={scaleVector || [1, 1, 1]} 
        />
      </Canvas>
    </div>
  );
}