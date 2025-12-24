"use client";

import { CuboidCollider, RigidBody } from '@react-three/rapier';
import type { IntersectionEnterPayload, RapierRigidBody } from '@react-three/rapier';
import { Quaternion } from 'three';
import { useGameStore, type BallColor, type ReleasedBall } from '@/stores/useGameStore';

const parseBallInfo = (payload: IntersectionEnterPayload): ReleasedBall | null => {
  const userData = payload?.other?.rigidBodyObject?.userData as Partial<ReleasedBall> | undefined;
  if (userData?.id && userData?.color && typeof userData.number === 'number') {
    return { id: userData.id, color: userData.color as BallColor, number: userData.number };
  }
  const name = payload?.other?.rigidBodyObject?.name ?? '';
  if (!name.includes('ball')) return null;
  const parts = name.split('_'); // ball_<index>_<color>_<number>
  const id = parts.slice(0, 2).join('_');
  const colorPart = parts[2] as BallColor | undefined;
  const numberPart = Number(parts[3]);
  const color: BallColor = colorPart && ['white', 'red', 'gold', 'green'].includes(colorPart)
    ? colorPart
    : 'white';
  const number = Number.isFinite(numberPart) ? numberPart : -1;
  return { id, color, number };
};

type StandProps = {
  drumRef: React.MutableRefObject<RapierRigidBody | null>;
  rotationRef: React.MutableRefObject<number>;
};

export const Stand = ({ drumRef, rotationRef }: StandProps) => {
  const { addReleasedBall, setSpinning } = useGameStore();

  const handleEnter = (e: IntersectionEnterPayload) => {
    const info = parseBallInfo(e);
    if (!info) return;
    addReleasedBall(info);
    setSpinning(false); // 1個出たら停止
    rotationRef.current = 0; // 初期角度に戻す
    if (drumRef.current) {
      const q = new Quaternion();
      drumRef.current.setNextKinematicRotation(q);
    }
    // eslint-disable-next-line no-console
    console.log('WIN!', info);
  };

  return (
    <RigidBody type="fixed" colliders={false} name="stand">
      <CuboidCollider args={[3, 0.25, 3]} position={[0, -3.2, 0]} />
      <CuboidCollider
        sensor
        args={[0.5, 0.2, 0.5]}
        position={[0, -3.0, 0]}
        onIntersectionEnter={handleEnter}
        name="stand-sensor"
      />
    </RigidBody>
  );
};

