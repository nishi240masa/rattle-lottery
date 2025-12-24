"use client";

import { useGameStore } from '@/stores/useGameStore';

export const Interface = () => {
  const {
    lastWinningBall,
    lastWinningNumber,
    lastWinningId,
    winningTick,
    totalBalls,
    isSpinning,
    setSpinning,
    spinSpeed,
    setSpinSpeed,
    releasedBalls,
    resetAll
  } = useGameStore();

  const releasedSet = new Set(releasedBalls.map((b) => b.number));

  return (
    <div className="panel">
      <h2>Garagara 3D</h2>
      <div className="result-banner" key={winningTick}>
        {lastWinningBall && lastWinningNumber !== null ? (
          <>
            <div className="badge" style={{ background: '#10b981' }}>BINGO</div>
            <div className="result-main">
              <span className="result-number">#{lastWinningNumber}</span>
              <span className="result-color">ball</span>
            </div>
            <div className="result-sub">{lastWinningId}</div>
          </>
        ) : (
          <div className="result-wait">玉を待機中…</div>
        )}
      </div>
      <div className="status">
        <div>玉の総数: {totalBalls}</div>
        <div>
          結果:{' '}
          {lastWinningBall && lastWinningNumber !== null
            ? `当たり: #${lastWinningNumber} (${lastWinningBall})`
            : '待機中'}
        </div>
        <div>回転速度: {spinSpeed.toFixed(2)} rad/s</div>
        <div>回転状態: {isSpinning ? '回転中' : '停止中'}</div>
      </div>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 12 }}>
        <button className="button" type="button" onClick={() => setSpinning(!isSpinning)}>
          {isSpinning ? '止める' : '回す'}
        </button>
        <button className="button" type="button" onClick={resetAll}>
          リセット
        </button>
      </div>
      <div style={{ marginTop: 12 }}>
        <label style={{ fontSize: 12, color: '#ccc' }}>
          回転速度
          <input
            type="range"
            min="0"
            max="5"
            step="0.1"
            value={spinSpeed}
            onChange={(e) => setSpinSpeed(Number(e.target.value))}
            style={{ width: '100%', marginTop: 4 }}
          />
        </label>
      </div>
      <div style={{ marginTop: 12 }}>
        <div style={{ fontSize: 12, color: '#ccc', marginBottom: 6 }}>排出履歴 (BINGO ボード)</div>
        <div className="bingo-board">
          {Array.from({ length: totalBalls }).map((_, i) => {
            const num = i + 1;
            const hit = releasedSet.has(num);
            const isLast = lastWinningNumber === num;
            return (
              <div
                key={num}
                className={`bingo-cell ${hit ? 'hit' : ''} ${isLast ? 'last-hit' : ''}`}
                aria-label={hit ? `Hit ${num}` : `Number ${num}`}
              >
                {num}
              </div>
            );
          })}
        </div>
        <div className="bingo-legend">
          <span className="legend-box hit" /> 出た番号
          <span className="legend-box last-hit" style={{ marginLeft: 12 }} /> 直近の番号
        </div>
      </div>
    </div>
  );
};

