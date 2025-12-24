"use client";

import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment } from '@react-three/drei';
import { Physics } from '@react-three/rapier';
import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import type { RapierRigidBody } from '@react-three/rapier';
import { Drum } from './Garagara/Drum';
import { Balls } from './Garagara/Balls';
import { Stand } from './Garagara/Stand';
import { SpinController } from './Garagara/SpinController';
import { useGameStore } from '@/stores/useGameStore';

export const Experience = () => {
  const drumRef = useRef<RapierRigidBody>(null);
  const rotationRef = useRef(0);
  const { resetCount, setSpinning, setSpinSpeed, isSpinning } = useGameStore();

  const [physicsKey, setPhysicsKey] = useState(() => crypto.randomUUID());

  useEffect(() => {
    setPhysicsKey(crypto.randomUUID());
    rotationRef.current = 0;
    setSpinning(false);
    setSpinSpeed(1.0);
  }, [resetCount, setSpinning, setSpinSpeed]);

  return (
    <Canvas camera={{ position: [0, -6, 10], fov: 50 }}>
      <color attach="background" args={['#0b1020']} />
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 5, 5]} intensity={0.7} />
      <Environment preset="city" />
      <Suspense fallback={null}>
        <Physics key={physicsKey} debug timeStep={1 / 60}>
          <Drum rigidBodyRef={drumRef} rotationRef={rotationRef} isHoleOpen={isSpinning} />
          <Balls key={physicsKey} count={50} />
          <Stand drumRef={drumRef} rotationRef={rotationRef} />
        </Physics>
        <OrbitControls enablePan enableZoom enableRotate />
        <SpinController rotationRef={rotationRef} />
      </Suspense>
    </Canvas>
  );
};

