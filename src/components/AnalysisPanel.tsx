import React from 'react';
import type { DifficultyResults, PlayerStats } from '../utils/calculations';

interface AnalysisPanelProps {
  results: DifficultyResults;
  player: PlayerStats;
}

export const AnalysisPanel: React.FC<AnalysisPanelProps> = ({
  results,
  player,
}) => {
  const {
    ttk,
    survivalHits,
    pressure,
    difficulty,
  } = results;

  // Generate dynamic analysis bullets
  const getAnalysisBullets = (): string[] => {
    const bullets: string[] = [];

    // 1. Pressure Bullet
    if (pressure > 10) {
      bullets.push('Boss aggression creates constant pressure with minimal recovery windows.');
    } else if (pressure < 3) {
      bullets.push('Boss provides generous recovery opportunities, letting players easily reset positioning.');
    } else {
      bullets.push('Moderate boss aggression balances offensive openings with reasonable pressure cycles.');
    }

    // 2. Survivability Bullet
    if (survivalHits < 8) {
      bullets.push('Player survivability is low. Mistakes are heavily punished and can quickly lead to defeat.');
    } else if (survivalHits > 18) {
      bullets.push('High player survivability allows room for error, absorbing multiple mistakes.');
    } else {
      bullets.push('Balanced survivability allows the player to survive a few consecutive errors.');
    }

    // 3. TTK Bullet
    if (ttk >= 50) {
      bullets.push('Long fight duration increases mental fatigue, resource depletion, and failure probability.');
    } else if (ttk <= 20) {
      bullets.push('Short combat window reduces endurance demands, making quick retries highly satisfying.');
    } else {
      bullets.push('Standard encounter length tests consistency without becoming an endurance test.');
    }

    // 4. Dodge/Skill mechanical bullet
    if (player.dodgeSkill >= 8) {
      bullets.push('High player dodge skill significantly mitigates incoming damage and shapes the difficulty curve.');
    } else if (player.dodgeSkill <= 3) {
      bullets.push('Low dodge capability places heavy reliance on flask reserves and raw tankiness.');
    }

    // 5. Heal reserve bullet
    if (player.heals >= 6 && player.healAmount >= 30) {
      bullets.push('Ample flask reserves offer a substantial safety net for extended recovery.');
    } else if (player.heals <= 1) {
      bullets.push('Extremely limited flask recovery forces a near-flawless execution requirement.');
    }

    // Return 3-5 bullets
    return bullets.slice(0, 5);
  };

  // Generate experience prediction
  const getExperiencePrediction = (): string => {
    if (difficulty <= 2) {
      return 'Feels like a story-mode boss. Fun, fast, and accessible to any player.';
    }
    if (difficulty <= 4) {
      return 'Casual RPG experience. Fun mechanical core with plenty of room for error.';
    }
    if (difficulty <= 6) {
      return 'Fair but challenging. Requires basic pattern recognition and steady execution.';
    }
    if (difficulty <= 8) {
      return 'Hardcore challenge. Requires strong pattern recognition, quick reactions, and optimized actions.';
    }
    // For Brutal (difficulty > 8)
    if (survivalHits < 5) {
      return 'Feels similar to a Soulslike boss. Expect 10–20 deaths before victory.';
    }
    return 'Brutal endurance fight. Requires intense focus and absolute pattern optimization.';
  };

  const bullets = getAnalysisBullets();
  const prediction = getExperiencePrediction();

  return (
    <div className="analysis-panel glass-card">
      <div className="card-header">
        <h3 className="section-title">Encounter Dynamics & Insights</h3>
        <span className="section-subtitle">Predictive design feedback based on current parameters</span>
      </div>

      <div className="analysis-grid">
        <div className="analysis-bullets-col">
          <h4 className="column-title text-accent-crimson">Balance Diagnostics</h4>
          <ul className="diagnostics-list">
            {bullets.map((bullet, idx) => (
              <li key={idx} className="diagnostic-item">
                <span className="bullet-dot"></span>
                <span className="bullet-text">{bullet}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="analysis-prediction-col">
          <h4 className="column-title text-accent-purple">Player Experience Projection</h4>
          <div className="prediction-box">
            <div className="prediction-icon">🎮</div>
            <div className="prediction-content">
              <div className="prediction-quote">“{prediction}”</div>
              <p className="prediction-detail">
                Based on a simulated difficulty of <strong style={{ color: results.difficultyColor }}>{difficulty.toFixed(1)}/10</strong>, 
                players will likely perceive this as a <span className="badge-inline" style={{ backgroundColor: `${results.difficultyColor}1b`, color: results.difficultyColor, borderColor: results.difficultyColor }}>{results.difficultyCategory.toUpperCase()}</span> boss encounter.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
