# 🎮 Boss Fight Difficulty Simulator

A polished, retro arcade pixel-style game design balancing tool built to simulate, model, and analyze the perceived difficulty of video game boss encounters. 

Designed with an 8-bit CRT monitor aesthetic (complete with linear scanline overlays and phosphor flicker effects), this tool helps developers instantly visualize how tweaks to player stats (HP, Damage, Dodging, Flask counts) and boss aggression parameters (HP, Damage, frequency, recovery windows) affect the overall player experience.

---

## ⚙️ Core Calculations Modeled

The simulator utilizes a deterministic mathematical framework to evaluate combat difficulty:

1. **Time to Kill (TTK)**:
   $$\text{ttk} = \frac{\text{bossHP}}{\text{playerDamage}}$$
   *Measures the absolute offensive requirement. Higher TTK increases player endurance pressure.*

2. **Effective Player HP (EHP)**:
   $$\text{effectiveHP} = \text{playerHP} + (\text{healAmount} \times \text{heals})$$
   *Aggregates raw health pool with total recovery potential.*

3. **Dodge Multiplier**:
   $$\text{dodgeMultiplier} = \max(0.35, 1 - ((\text{dodgeSkill} - 1) \times 0.07))$$
   *Converts player mechanical skill rating (1-10) into percentage damage mitigation (capped at 65% reduction).*

4. **Effective Boss Damage**:
   $$\text{effectiveBossDamage} = \text{bossDamage} \times \text{dodgeMultiplier}$$

5. **Survival Hits**:
   $$\text{survivalHits} = \frac{\text{effectiveHP}}{\text{effectiveBossDamage}}$$
   *The average number of unmitigated strikes the player can survive before running out of flasks.*

6. **Boss Pressure Score**:
   $$\text{pressure} = \frac{\text{aggression} \times \text{frequency}}{\text{punishWindow}}$$
   *Models the encounter pacing by dividing combat frequency and aggression by post-attack recovery windows.*

7. **Survival Factor**:
   $$\text{survivalFactor} = \text{clamp}\left(\frac{100}{\text{survivalHits}}, 0, 100\right)$$

8. **Difficulty Score**:
   $$\text{difficultyRaw} = (\text{ttk} \times 0.3) + (\text{pressure} \times 4) + (\text{survivalFactor} \times 0.3)$$
   $$\text{difficulty} = \text{clamp}\left(\frac{\text{difficultyRaw}}{6}, 1, 10\right) \quad \text{(Rounded to 1 decimal place)}$$

---

## 🕹️ Features

- **Segemented Arcade Meter**: Visualizes difficulty ratings from `1.0` (Very Easy) to `10.0` (Brutal) as colored neon energy bars.
- **Animated Sliders**: Range handles glide smoothly to target values when selecting preset configurations (450ms cubic ease-out transitions).
- **Manual Interrupts**: Interacting with range sliders instantly pauses ongoing transitions and restores manual control.
- **Dynamic Diagnostics**: Generates balance telemetry and predicts player experiences (e.g. story-mode, Souls-like, or endurance test).
- **Balance Presets**:
  - **Casual RPG Boss**: Moderate health, low aggression, plenty of recovery.
  - **Souls Boss**: High damage, tight attack windows, precise timing requirements.
  - **Bullet Hell Boss**: Constant high-frequency projectile fire requiring high dodge skills.
  - **Crimson Loop Boss**: Mentally exhausting high-focus combat profile.

---

## 🛠️ Installation & Getting Started

This application is built with **React**, **Vite**, **TypeScript**, and **Vanilla CSS**.

To run the development server locally:

1. Clone or navigate to the project directory:
   ```bash
   cd "Digital Heroes"
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the dev server:
   ```bash
   npm run dev
   ```
4. Build the production package:
   ```bash
   npm run build
   ```

---

## 🛡️ Credits & Contribution

Developed with ❤️ by **Clyde Correa** — [clydecorrea78@gmail.com](mailto:clydecorrea78@gmail.com).

This project was built for **Digital Heroes** — [https://digitalheroesco.com](https://digitalheroesco.com).
