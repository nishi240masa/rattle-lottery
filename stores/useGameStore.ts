import { create } from 'zustand';

export type BallColor = 'white' | 'red' | 'gold' | 'green';

export type ReleasedBall = {
  id: string;
  color: BallColor;
  number: number;
};

type GameState = {
  isDragging: boolean;
  isSpinning: boolean;
  spinSpeed: number;
  lastWinningBall: BallColor | null;
  lastWinningNumber: number | null;
  lastWinningId: string | null;
  winningTick: number;
  releasedBalls: ReleasedBall[];
  totalBalls: number;
  resetCount: number;
  setDragging: (isDragging: boolean) => void;
  setSpinning: (isSpinning: boolean) => void;
  setSpinSpeed: (speed: number) => void;
  setWinningBall: (color: BallColor) => void;
  setWinningNumber: (num: number | null) => void;
  setWinningId: (id: string | null) => void;
  addReleasedBall: (ball: ReleasedBall) => void;
  resetAll: () => void;
};

export const useGameStore = create<GameState>((set) => ({
  isDragging: false,
  isSpinning: false,
  spinSpeed: 1.0,
  lastWinningBall: null,
  lastWinningNumber: null,
  lastWinningId: null,
  winningTick: 0,
  releasedBalls: [],
  totalBalls: 50,
  resetCount: 0,
  setDragging: (v) => set({ isDragging: v }),
  setSpinning: (v) => set({ isSpinning: v }),
  setSpinSpeed: (speed) => set({ spinSpeed: speed }),
  setWinningBall: (c) => set({ lastWinningBall: c }),
  setWinningNumber: (num) => set({ lastWinningNumber: num }),
  setWinningId: (id) => set({ lastWinningId: id }),
  addReleasedBall: (ball) =>
    set((state) => {
      if (state.releasedBalls.find((b) => b.id === ball.id)) return state;
      return {
        releasedBalls: [...state.releasedBalls, ball],
        lastWinningBall: ball.color,
        lastWinningNumber: ball.number,
        lastWinningId: ball.id,
        winningTick: state.winningTick + 1
      };
    }),
  resetAll: () =>
    set((state) => ({
      lastWinningBall: null,
      lastWinningNumber: null,
      lastWinningId: null,
      winningTick: 0,
      releasedBalls: [],
      isSpinning: false,
      spinSpeed: 1.0,
      resetCount: state.resetCount + 1
    }))
}));

