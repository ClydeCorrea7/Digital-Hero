import { useState, useMemo, useRef } from 'react';
import { calculateDifficulty } from './utils/calculations';
import type { PlayerStats, BossStats } from './utils/calculations';
import { Slider } from './components/Slider';
import { PresetSelector, PRESETS } from './components/PresetSelector';
import type { Preset } from './components/PresetSelector';
import { DifficultyMeter } from './components/DifficultyMeter';
import { AnalysisPanel } from './components/AnalysisPanel';

export default function App() {
  // Player Stats State
  const [playerHP, setPlayerHP] = useState(300);
  const [playerDamage, setPlayerDamage] = useState(50);
  const [healAmount, setHealAmount] = useState(30);
  const [heals, setHeals] = useState(3);
  const [dodgeSkill, setDodgeSkill] = useState(5);

  // Boss Stats State
  const [bossHP, setBossHP] = useState(2000);
  const [bossDamage, setBossDamage] = useState(70);
  const [frequency, setFrequency] = useState(5);
  const [aggression, setAggression] = useState(5);
  const [punishWindow, setPunishWindow] = useState(5);

  // Tracks active preset (if sliders match a preset)
  const activePresetId = useMemo(() => {
    const match = PRESETS.find(
      (p) =>
        p.playerHP === playerHP &&
        p.playerDamage === playerDamage &&
        p.healAmount === healAmount &&
        p.heals === heals &&
        p.dodgeSkill === dodgeSkill &&
        p.bossHP === bossHP &&
        p.bossDamage === bossDamage &&
        p.frequency === frequency &&
        p.aggression === aggression &&
        p.punishWindow === punishWindow
    );
    return match ? match.id : null;
  }, [
    playerHP,
    playerDamage,
    healAmount,
    heals,
    dodgeSkill,
    bossHP,
    bossDamage,
    frequency,
    aggression,
    punishWindow,
  ]);

  // Animation Reference
  const animationRef = useRef<number | null>(null);

  const cancelCurrentAnimation = () => {
    if (animationRef.current !== null) {
      cancelAnimationFrame(animationRef.current);
      animationRef.current = null;
    }
  };

  // Handle Preset Select with Sliding Animation
  const handleSelectPreset = (preset: Preset) => {
    cancelCurrentAnimation();
    
    const duration = 450; // ms transition duration
    const startTime = performance.now();
    
    const startHP = playerHP;
    const startDamage = playerDamage;
    const startHealAmount = healAmount;
    const startHeals = heals;
    const startDodgeSkill = dodgeSkill;
    const startBossHP = bossHP;
    const startBossDamage = bossDamage;
    const startFrequency = frequency;
    const startAggression = aggression;
    const startPunishWindow = punishWindow;

    const animate = (time: number) => {
      const elapsed = time - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Smooth cubic ease-out curve
      const ease = 1 - Math.pow(1 - progress, 3);
      
      setPlayerHP(Math.round(startHP + (preset.playerHP - startHP) * ease));
      setPlayerDamage(Math.round(startDamage + (preset.playerDamage - startDamage) * ease));
      setHealAmount(Math.round(startHealAmount + (preset.healAmount - startHealAmount) * ease));
      setHeals(Math.round(startHeals + (preset.heals - startHeals) * ease));
      setDodgeSkill(Math.round(startDodgeSkill + (preset.dodgeSkill - startDodgeSkill) * ease));
      setBossHP(Math.round(startBossHP + (preset.bossHP - startBossHP) * ease));
      setBossDamage(Math.round(startBossDamage + (preset.bossDamage - startBossDamage) * ease));
      setFrequency(Math.round(startFrequency + (preset.frequency - startFrequency) * ease));
      setAggression(Math.round(startAggression + (preset.aggression - startAggression) * ease));
      setPunishWindow(Math.round(startPunishWindow + (preset.punishWindow - startPunishWindow) * ease));
      
      if (progress < 1) {
        animationRef.current = requestAnimationFrame(animate);
      } else {
        animationRef.current = null;
      }
    };
    
    animationRef.current = requestAnimationFrame(animate);
  };

  // Setter Wrappers to instantly cancel animation on manual adjustments
  const handlePlayerHPChange = (val: number) => { cancelCurrentAnimation(); setPlayerHP(val); };
  const handlePlayerDamageChange = (val: number) => { cancelCurrentAnimation(); setPlayerDamage(val); };
  const handleHealAmountChange = (val: number) => { cancelCurrentAnimation(); setHealAmount(val); };
  const handleHealsChange = (val: number) => { cancelCurrentAnimation(); setHeals(val); };
  const handleDodgeSkillChange = (val: number) => { cancelCurrentAnimation(); setDodgeSkill(val); };

  const handleBossHPChange = (val: number) => { cancelCurrentAnimation(); setBossHP(val); };
  const handleBossDamageChange = (val: number) => { cancelCurrentAnimation(); setBossDamage(val); };
  const handleFrequencyChange = (val: number) => { cancelCurrentAnimation(); setFrequency(val); };
  const handleAggressionChange = (val: number) => { cancelCurrentAnimation(); setAggression(val); };
  const handlePunishWindowChange = (val: number) => { cancelCurrentAnimation(); setPunishWindow(val); };

  // Compile stats for calculations
  const playerStats: PlayerStats = useMemo(
    () => ({
      hp: playerHP,
      damage: playerDamage,
      healAmount,
      heals,
      dodgeSkill,
    }),
    [playerHP, playerDamage, healAmount, heals, dodgeSkill]
  );

  const bossStats: BossStats = useMemo(
    () => ({
      hp: bossHP,
      damage: bossDamage,
      frequency,
      aggression,
      punishWindow,
    }),
    [bossHP, bossDamage, frequency, aggression, punishWindow]
  );

  // Compute live balancing formulas
  const results = useMemo(
    () => calculateDifficulty(playerStats, bossStats),
    [playerStats, bossStats]
  );

  // Reset all to defaults helper (smoothly animated back to defaults)
  const handleResetToDefault = () => {
    handleSelectPreset({
      id: 'default',
      name: 'Default Stats',
      playerHP: 300,
      playerDamage: 50,
      healAmount: 30,
      heals: 3,
      dodgeSkill: 5,
      bossHP: 2000,
      bossDamage: 70,
      frequency: 5,
      aggression: 5,
      punishWindow: 5
    });
  };

  return (
    <div className="app-container">
      {/* Top Header */}
      <header className="app-header">
        <div className="header-brand">
          <div className="header-logo-glow"></div>
          <div className="header-text-group">
            <h1 className="app-title">Boss Fight Difficulty Simulator</h1>
            <p className="app-subtitle">Model how stat tuning changes player experience.</p>
          </div>
        </div>
        <div className="header-actions">
          <a
            href="https://digitalheroesco.com"
            target="_blank"
            rel="noopener noreferrer"
            className="digital-heroes-btn"
          >
            Built for Digital Heroes
          </a>
        </div>
      </header>

      {/* Main Grid */}
      <main className="app-main">
        {/* Preset Selector Banner */}
        <PresetSelector activePresetId={activePresetId} onSelect={handleSelectPreset} />

        {/* Sliders Configuration Panels */}
        <div className="controls-grid">
          {/* Player Configuration Card */}
          <div className="control-card glass-card player-theme">
            <div className="card-header border-cyan">
              <span className="card-icon">⚔️</span>
              <h2 className="card-title text-cyan">Player Balance Parameters</h2>
            </div>
            
            <div className="sliders-stack">
              <Slider
                label="Player HP"
                min={100}
                max={500}
                value={playerHP}
                onChange={handlePlayerHPChange}
                unit="HP"
                accentClass="accent-cyan"
              />
              <Slider
                label="Player Damage"
                min={10}
                max={100}
                value={playerDamage}
                onChange={handlePlayerDamageChange}
                unit="DMG"
                accentClass="accent-cyan"
              />
              <Slider
                label="Heal Amount Per Flask"
                min={0}
                max={50}
                value={healAmount}
                onChange={handleHealAmountChange}
                unit="HP"
                accentClass="accent-cyan"
              />
              <Slider
                label="Number of Heals"
                min={0}
                max={10}
                value={heals}
                onChange={handleHealsChange}
                unit="Flasks"
                accentClass="accent-cyan"
              />
              <Slider
                label="Dodge Skill"
                min={1}
                max={10}
                value={dodgeSkill}
                onChange={handleDodgeSkillChange}
                unit="/ 10"
                tooltip="Represents player mechanical skill."
                accentClass="accent-cyan"
              />
            </div>
          </div>

          {/* Boss Configuration Card */}
          <div className="control-card glass-card boss-theme">
            <div className="card-header border-crimson">
              <span className="card-icon">👿</span>
              <h2 className="card-title text-crimson">Boss Balance Parameters</h2>
            </div>

            <div className="sliders-stack">
              <Slider
                label="Boss HP"
                min={500}
                max={5000}
                value={bossHP}
                onChange={handleBossHPChange}
                unit="HP"
                accentClass="accent-crimson"
              />
              <Slider
                label="Boss Damage"
                min={10}
                max={150}
                value={bossDamage}
                onChange={handleBossDamageChange}
                unit="DMG"
                accentClass="accent-crimson"
              />
              <Slider
                label="Attack Frequency"
                min={1}
                max={10}
                value={frequency}
                onChange={handleFrequencyChange}
                unit="/ 10"
                tooltip="Higher means more attacks per combat cycle."
                accentClass="accent-crimson"
              />
              <Slider
                label="Aggression"
                min={1}
                max={10}
                value={aggression}
                onChange={handleAggressionChange}
                unit="/ 10"
                tooltip="Higher means boss pressures player harder."
                accentClass="accent-crimson"
              />
              <Slider
                label="Punish Window"
                min={1}
                max={10}
                value={punishWindow}
                onChange={handlePunishWindowChange}
                unit="/ 10"
                tooltip="Higher means longer recovery after boss attacks."
                accentClass="accent-crimson"
              />
            </div>
          </div>
        </div>

        {/* Simulation Output Dashboard */}
        <div className="dashboard-results-container">
          <DifficultyMeter results={results} />
          
          <AnalysisPanel results={results} player={playerStats} />
        </div>

        <div className="reset-bar">
          <button onClick={handleResetToDefault} className="reset-btn-secondary">
            Reset to Simulation Defaults
          </button>
        </div>
      </main>

      {/* Footer Section */}
      <footer className="app-footer">
        <div className="footer-content">
          <div className="footer-left">
            <p className="footer-author">
              Built by Clyde Correa —{' '}
              <a href="mailto:clydecorrea78@gmail.com" className="email-link">
                clydecorrea78@gmail.com
              </a>
            </p>
          </div>
          <div className="footer-right">
            <a
              href="https://digitalheroesco.com"
              target="_blank"
              rel="noopener noreferrer"
              className="digital-heroes-footer-btn"
            >
              Built for Digital Heroes
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
