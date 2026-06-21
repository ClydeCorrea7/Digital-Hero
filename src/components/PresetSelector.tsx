import React from 'react';

export interface Preset {
  id: string;
  name: string;
  playerHP: number;
  playerDamage: number;
  healAmount: number;
  heals: number;
  dodgeSkill: number;
  bossHP: number;
  bossDamage: number;
  frequency: number;
  aggression: number;
  punishWindow: number;
  description?: string;
}

export const PRESETS: Preset[] = [
  {
    id: 'casual',
    name: 'Casual RPG Boss',
    playerHP: 400,
    playerDamage: 80,
    healAmount: 40,
    heals: 5,
    dodgeSkill: 7,
    bossHP: 1500,
    bossDamage: 40,
    frequency: 3,
    aggression: 3,
    punishWindow: 8,
    description: 'A forgiving fight with low pressure and plenty of room for error.'
  },
  {
    id: 'souls',
    name: 'Souls Boss',
    playerHP: 250,
    playerDamage: 50,
    healAmount: 30,
    heals: 4,
    dodgeSkill: 7,
    bossHP: 2800,
    bossDamage: 90,
    frequency: 7,
    aggression: 8,
    punishWindow: 4,
    description: 'Demands precise timing, offering short opening windows and heavy damage.'
  },
  {
    id: 'bullet_hell',
    name: 'Bullet Hell Boss',
    playerHP: 200,
    playerDamage: 45,
    healAmount: 20,
    heals: 3,
    dodgeSkill: 9,
    bossHP: 2500,
    bossDamage: 75,
    frequency: 10,
    aggression: 9,
    punishWindow: 3,
    description: 'Near-constant attack loops requiring extreme dodge skills and focus.'
  },
  {
    id: 'crimson_loop',
    name: 'Crimson Loop Boss',
    playerHP: 180,
    playerDamage: 40,
    healAmount: 15,
    heals: 2,
    dodgeSkill: 8,
    bossHP: 3500,
    bossDamage: 120,
    frequency: 9,
    aggression: 10,
    punishWindow: 2,
    description: 'Designed for mentally exhausting but fair high-focus combat.'
  }
];

interface PresetSelectorProps {
  activePresetId: string | null;
  onSelect: (preset: Preset) => void;
}

export const PresetSelector: React.FC<PresetSelectorProps> = ({
  activePresetId,
  onSelect,
}) => {
  return (
    <div className="presets-container glass-card">
      <div className="card-header">
        <h3 className="section-title">Simulation Presets</h3>
        <span className="section-subtitle">Instantly tune stats for classic encounter profiles</span>
      </div>
      <div className="presets-grid">
        {PRESETS.map((preset) => {
          const isActive = activePresetId === preset.id;
          return (
            <button
              key={preset.id}
              onClick={() => onSelect(preset)}
              className={`preset-btn ${isActive ? 'active' : ''} ${preset.id}-preset`}
            >
              <div className="preset-name">{preset.name}</div>
              {preset.description && (
                <div className="preset-desc">{preset.description}</div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
