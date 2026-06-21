export interface PlayerStats {
  hp: number;
  damage: number;
  healAmount: number;
  heals: number;
  dodgeSkill: number;
}

export interface BossStats {
  hp: number;
  damage: number;
  frequency: number;
  aggression: number;
  punishWindow: number;
}

export interface DifficultyResults {
  ttk: number;
  effectiveHP: number;
  dodgeMultiplier: number;
  effectiveBossDamage: number;
  survivalHits: number;
  pressure: number;
  survivalFactor: number;
  difficulty: number;
  difficultyCategory: 'Very Easy' | 'Casual' | 'Challenging' | 'Hardcore' | 'Brutal';
  difficultyColor: string;
}

export function calculateDifficulty(player: PlayerStats, boss: BossStats): DifficultyResults {
  // 1. Time To Kill
  const safePlayerDamage = Math.max(1, player.damage);
  const ttk = boss.hp / safePlayerDamage;

  // 2. Effective Player HP
  const effectiveHP = player.hp + (player.healAmount * player.heals);

  // 3. Dodge Multiplier (clamp minimum at 0.35)
  const dodgeMultiplier = Math.max(0.35, 1 - ((player.dodgeSkill - 1) * 0.07));

  // 4. Effective Boss Damage
  const effectiveBossDamage = boss.damage * dodgeMultiplier;

  // 5. Survival Hits
  const safeEffectiveBossDamage = Math.max(0.1, effectiveBossDamage);
  const survivalHits = effectiveHP / safeEffectiveBossDamage;

  // 6. Pressure Score
  const safePunishWindow = Math.max(0.1, boss.punishWindow);
  const pressure = (boss.aggression * boss.frequency) / safePunishWindow;

  // 7. Survival Factor (clamp between 0 and 100)
  const safeSurvivalHits = Math.max(0.1, survivalHits);
  const survivalFactor = Math.max(0, Math.min(100, 100 / safeSurvivalHits));

  // 8. Difficulty Score
  const difficultyRaw = (ttk * 0.3) + (pressure * 4) + (survivalFactor * 0.3);
  
  // Normalize to 1–10: difficulty = clamp(difficultyRaw / 6, 1, 10), round to 1 decimal
  const normalizedDifficulty = difficultyRaw / 6;
  const difficulty = Math.max(1, Math.min(10, Math.round(normalizedDifficulty * 10) / 10));

  // Difficulty Category
  let difficultyCategory: DifficultyResults['difficultyCategory'] = 'Challenging';
  let difficultyColor = '#eab308'; // default yellow

  if (difficulty < 2) {
    difficultyCategory = 'Very Easy';
    difficultyColor = '#10b981'; // emerald green
  } else if (difficulty < 4) {
    difficultyCategory = 'Casual';
    difficultyColor = '#06b6d4'; // cyan
  } else if (difficulty < 6) {
    difficultyCategory = 'Challenging';
    difficultyColor = '#f59e0b'; // amber/orange
  } else if (difficulty < 8) {
    difficultyCategory = 'Hardcore';
    difficultyColor = '#ef4444'; // red
  } else {
    difficultyCategory = 'Brutal';
    difficultyColor = '#a855f7'; // purple
  }

  return {
    ttk,
    effectiveHP,
    dodgeMultiplier,
    effectiveBossDamage,
    survivalHits,
    pressure,
    survivalFactor,
    difficulty,
    difficultyCategory,
    difficultyColor,
  };
}
