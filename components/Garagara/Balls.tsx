"use client";

import { useMemo, useRef } from 'react';
import { InstancedRigidBodies } from '@react-three/rapier';
import { InstancedMesh } from 'three';
import type { BallColor } from '@/stores/useGameStore';

type BallsProps = {
  count?: number;
};

type Instance = {
  key: string;
  id: string;
  color: BallColor;
  number: number;
  position: [number, number, number];
  rotation: [number, number, number];
};

export const Balls = ({ count = 50 }: BallsProps) => {
  const meshRef = useRef<InstancedMesh>(null);
  const palette: BallColor[] = ['white']; // 色分けしない

  const instances = useMemo<Instance[]>(() => {
    return Array.from({ length: count }).map((_, i) => {
      const number = i + 1;
      return {
        key: `ball_${i}`,
        id: `ball_${i}`,
        number,
        color: palette[i % palette.length],
        position: [
          (Math.random() - 0.5) * 2,
          (Math.random() - 0.5) * 2,
          (Math.random() - 0.5) * 1
        ],
        rotation: [Math.random(), Math.random(), 0]
      };
    });
  }, [count]);

  return (
    <InstancedRigidBodies
      instances={instances.map((i) => ({
        key: i.key,
        position: i.position,
        rotation: i.rotation,
        name: `${i.id}_${i.color}_${i.number}`,
        userData: { id: i.id, color: i.color, number: i.number }
      }))}
      colliders="ball"
      restitution={0.5}
      friction={0.1}
      ccd
      mass={1}
      name="balls"
      >
      <instancedMesh
        ref={meshRef}
        args={[undefined, undefined, count]}
        castShadow
        receiveShadow
      >
        <sphereGeometry args={[0.15, 16, 16]} />
        <meshStandardMaterial color="#ffffff" />
      </instancedMesh>
    </InstancedRigidBodies>
  );
};

