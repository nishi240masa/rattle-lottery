"use client";

import { useFrame } from '@react-three/fiber';
import { useGameStore } from '@/stores/useGameStore';

type SpinControllerProps = {
  rotationRef: React.MutableRefObject<number>;
};

export const SpinController = ({ rotationRef }: SpinControllerProps) => {
  const { isSpinning, spinSpeed } = useGameStore();

  useFrame((_, delta) => {
    if (!isSpinning) return;
    rotationRef.current -= spinSpeed * delta;
  });

  return null;
};

