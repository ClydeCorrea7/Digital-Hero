import React from 'react';
import type { DifficultyResults } from '../utils/calculations';

interface DifficultyMeterProps {
  results: DifficultyResults;
}

export const DifficultyMeter: React.FC<DifficultyMeterProps> = ({ results }) => {
  const {
    ttk,
    effectiveHP,
    effectiveBossDamage,
    survivalHits,
    pressure,
    difficulty,
    difficultyCategory,
    difficultyColor,
  } = results;

  // 10-segment arcade power meter
  const totalSegments = 10;

  return (
    <div className="difficulty-meter-container pixel-card">
      <div className="card-header-pixel">
        <h3 className="section-title-pixel">&gt; DIFFICULTY TELEMETRY</h3>
        <span className="section-subtitle-pixel">SYSTEM DIAGNOSTICS & BALANCING RAW DATA</span>
      </div>

      <div className="dashboard-layout-pixel">
        {/* Arcade Power Meter Section */}
        <div className="arcade-section-pixel">
          <span className="meter-header">POWER METER</span>
          
          <div className="arcade-meter-wrapper">
            <div className="arcade-meter-frame">
              {Array.from({ length: totalSegments }).map((_, idx) => {
                const segmentValue = totalSegments - idx; // Start from top (10) down to 1
                const isLit = segmentValue <= difficulty;
                
                return (
                  <div
                    key={idx}
                    className={`meter-segment ${isLit ? 'lit' : 'unlit'}`}
                    style={{
                      backgroundColor: isLit ? difficultyColor : 'transparent',
                      boxShadow: isLit ? `0 0 10px ${difficultyColor}` : 'none',
                      borderColor: isLit ? '#fff' : 'rgba(255, 255, 255, 0.05)',
                    }}
                  />
                );
              })}
            </div>
            
            <div className="meter-digital-display">
              <span className="digital-label">SCORE</span>
              <span className="digital-value" style={{ color: difficultyColor, textShadow: `0 0 8px ${difficultyColor}` }}>
                {difficulty.toFixed(1)}
              </span>
              <span className="digital-max">/10</span>
            </div>
          </div>

          <div className="category-badge-container-pixel">
            <div
              className="category-badge-pixel"
              style={{
                backgroundColor: '#000',
                color: difficultyColor,
                borderColor: difficultyColor,
                boxShadow: `0 4px 0px ${difficultyColor}55`
              }}
            >
              {difficultyCategory.toUpperCase()}
            </div>
          </div>
        </div>

        {/* Telemetry Metrics Stack */}
        <div className="telemetry-grid-pixel">
          {/* Time To Kill */}
          <div className="telemetry-card-pixel">
            <span className="pixel-icon">⚔️</span>
            <div className="telemetry-info-pixel">
              <span className="telemetry-label-pixel">TIME TO KILL</span>
              <div className="telemetry-value-row-pixel">
                <span className="telemetry-number-pixel">{Math.round(ttk)}</span>
                <span className="telemetry-unit-pixel">HITS</span>
              </div>
              <span className="telemetry-desc-pixel">TTK target under raw DPS checks.</span>
            </div>
          </div>

          {/* Survival Hits */}
          <div className="telemetry-card-pixel">
            <span className="pixel-icon">🛡️</span>
            <div className="telemetry-info-pixel">
              <span className="telemetry-label-pixel">SURVIVAL HITS</span>
              <div className="telemetry-value-row-pixel">
                <span className="telemetry-number-pixel">{survivalHits.toFixed(1)}</span>
                <span className="telemetry-unit-pixel">HITS</span>
              </div>
              <span className="telemetry-desc-pixel">Average attacks player can absorb.</span>
            </div>
          </div>

          {/* Pressure Score */}
          <div className="telemetry-card-pixel">
            <span className="pixel-icon">🔥</span>
            <div className="telemetry-info-pixel">
              <span className="telemetry-label-pixel">BOSS PRESSURE</span>
              <div className="telemetry-value-row-pixel">
                <span className="telemetry-number-pixel">{pressure.toFixed(1)}</span>
              </div>
              <span className="telemetry-desc-pixel">Attacks per recover window ratio.</span>
            </div>
          </div>

          {/* EHP & EDMG Modifiers */}
          <div className="telemetry-card-pixel">
            <span className="pixel-icon">👾</span>
            <div className="telemetry-info-pixel">
              <span className="telemetry-label-pixel">MODIFIERS</span>
              <div className="telemetry-value-row-pixel">
                <span className="telemetry-small-val-pixel">EHP:{Math.round(effectiveHP)}</span>
                <span className="telemetry-small-val-pixel">EDMG:{Math.round(effectiveBossDamage)}</span>
              </div>
              <span className="telemetry-desc-pixel">Fills/heals vs. dodge absorption.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
