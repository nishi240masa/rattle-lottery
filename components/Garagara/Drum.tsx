"use client";

import { useFrame } from '@react-three/fiber';
import { CuboidCollider, RigidBody } from '@react-three/rapier';
import type { RapierRigidBody } from '@react-three/rapier';
import { useRef } from 'react';
import { Euler, Quaternion } from 'three';
import { calcSegmentWidth } from '@/utils/math';

type DrumProps = {
  rigidBodyRef: React.MutableRefObject<RapierRigidBody | null>;
  rotationRef: React.MutableRefObject<number>;
  segments?: number;
  radius?: number;
  depth?: number;
  holeIndex?: number;
  isHoleOpen?: boolean;
};

export const Drum = ({
  rigidBodyRef,
  rotationRef,
  // セグメント数を多くし、円形に近い開口を作る
  segments = 120,
  radius = 2.5,
  depth = 2.0,
  holeIndex = 0,
  isHoleOpen = true
}: DrumProps) => {
  const visualRef = useRef<THREE.Mesh>(null);
  const wallThickness = 0.1;
  const segmentWidth = calcSegmentWidth(radius, segments);
  const holeRadius = 0.16; // ball radius 0.15 より少し大きい
  const holeHalfAngle = Math.asin(holeRadius / radius); // この角度以内を欠損させる

  useFrame(() => {
    if (!rigidBodyRef.current) return;
    const q = new Quaternion();
    q.setFromEuler(new Euler(0, 0, rotationRef.current));
    rigidBodyRef.current.setNextKinematicRotation(q);

    if (visualRef.current) {
      visualRef.current.setRotationFromQuaternion(q);
    }
  });

  return (
    <RigidBody
      ref={rigidBodyRef}
      type="kinematicPosition"
      colliders={false}
      friction={0.5}
      restitution={0.1}
      name="drum"
    >
      {Array.from({ length: segments }).map((_, i) => {
        const angle = (i / segments) * Math.PI * 2;
        const holeCenter = (holeIndex / segments) * Math.PI * 2;
        const diff = Math.atan2(Math.sin(angle - holeCenter), Math.cos(angle - holeCenter)); // [-PI, PI]
        if (Math.abs(diff) < holeHalfAngle) return null;
        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius;

        return (
          <CuboidCollider
            key={i}
            args={[wallThickness, segmentWidth / 2, depth / 2]}
            position={[x, y, 0]}
            rotation={[0, 0, angle]}
          />
        );
      })}

      <CuboidCollider args={[radius + 1, radius + 1, 0.05]} position={[0, 0, depth / 2]} />
      <CuboidCollider args={[radius + 1, radius + 1, 0.05]} position={[0, 0, -depth / 2]} />

      {!isHoleOpen && (
        <CuboidCollider
          args={[holeRadius, holeRadius, depth / 2]}
          position={[Math.cos((holeIndex / segments) * Math.PI * 2) * radius, Math.sin((holeIndex / segments) * Math.PI * 2) * radius, 0]}
          rotation={[0, 0, (holeIndex / segments) * Math.PI * 2]}
        />
      )}

      <mesh ref={visualRef}>
        <cylinderGeometry args={[radius, radius, depth, segments]} />
        <meshStandardMaterial color="#8B4513" wireframe />
      </mesh>
    </RigidBody>
  );
};

