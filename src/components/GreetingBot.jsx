import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function Bot() {
  const groupRef = useRef();
  const headRef = useRef();
  const leftArmRef = useRef();
  const rightArmRef = useRef();
  
  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    
    // Gentle floating animation
    if (groupRef.current) {
      groupRef.current.position.y = Math.sin(time * 0.5) * 0.2;
      groupRef.current.rotation.y = Math.sin(time * 0.3) * 0.1;
    }
    
    // Head bobbing
    if (headRef.current) {
      headRef.current.rotation.x = Math.sin(time * 1.5) * 0.05;
      headRef.current.rotation.z = Math.cos(time * 1.2) * 0.03;
    }
    
    // Waving right arm
    if (rightArmRef.current) {
      rightArmRef.current.rotation.z = -Math.PI / 4 + Math.sin(time * 3) * 0.5;
    }
    
    // Left arm subtle movement
    if (leftArmRef.current) {
      leftArmRef.current.rotation.z = Math.PI / 4 + Math.sin(time * 2) * 0.1;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* Head */}
      <mesh ref={headRef} position={[0, 1.5, 0]}>
        <sphereGeometry args={[0.8, 32, 32]} />
        <meshStandardMaterial color="#4f46e5" metalness={0.3} roughness={0.4} />
      </mesh>

      {/* Eyes */}
      <mesh position={[-0.25, 1.6, 0.6]}>
        <sphereGeometry args={[0.1, 16, 16]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
      <mesh position={[0.25, 1.6, 0.6]}>
        <sphereGeometry args={[0.1, 16, 16]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>

      {/* Eye pupils */}
      <mesh position={[-0.25, 1.6, 0.65]}>
        <sphereGeometry args={[0.05, 16, 16]} />
        <meshStandardMaterial color="#000000" />
      </mesh>
      <mesh position={[0.25, 1.6, 0.65]}>
        <sphereGeometry args={[0.05, 16, 16]} />
        <meshStandardMaterial color="#000000" />
      </mesh>

      {/* Body */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[0.6, 0.8, 1.5, 32]} />
        <meshStandardMaterial color="#6366f1" metalness={0.2} roughness={0.6} />
      </mesh>

      {/* Body accent */}
      <mesh position={[0, 0.2, 0.6]}>
        <boxGeometry args={[1.2, 0.1, 0.1]} />
        <meshStandardMaterial color="#8b5cf6" />
      </mesh>

      {/* Left Arm */}
      <group ref={leftArmRef} position={[-1, 0.3, 0]}>
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.15, 0.15, 1, 16]} />
          <meshStandardMaterial color="#4f46e5" />
        </mesh>
        {/* Left Hand */}
        <mesh position={[-0.5, 0, 0]}>
          <sphereGeometry args={[0.2, 16, 16]} />
          <meshStandardMaterial color="#3730a3" />
        </mesh>
      </group>

      {/* Right Arm (waving) */}
      <group ref={rightArmRef} position={[1, 0.3, 0]}>
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.15, 0.15, 1, 16]} />
          <meshStandardMaterial color="#4f46e5" />
        </mesh>
        {/* Right Hand */}
        <mesh position={[0.5, 0, 0]}>
          <sphereGeometry args={[0.2, 16, 16]} />
          <meshStandardMaterial color="#3730a3" />
        </mesh>
      </group>

      {/* Base/Legs */}
      <mesh position={[0, -1.2, 0]}>
        <cylinderGeometry args={[0.3, 0.4, 0.8, 32]} />
        <meshStandardMaterial color="#4338ca" />
      </mesh>
    </group>
  );
}

export function GreetingBot() {
  return (
    <div className="fixed inset-0 z-40 pointer-events-none">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 md:w-80 md:h-80">
        <Canvas
          camera={{ position: [0, 0, 6], fov: 50 }}
          style={{ background: 'transparent' }}
        >
          <ambientLight intensity={0.5} />
          <directionalLight
            position={[5, 5, 5]}
            intensity={1}
          />
          <pointLight position={[-5, 5, 5]} intensity={0.5} />
          
          <Bot />
        </Canvas>
      </div>
    </div>
  );
}
