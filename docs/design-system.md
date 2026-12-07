# Design System — Timeliners Kolkata

## 1. Aesthetic Mood
**Edgy Liquid Glass Cinema**: Dark obsidian canvas layered with drifting ambient light orbs, refractive frosted glass panels (`backdrop-blur-2xl saturate-165`), inner top specular rims, mouse-tracking spotlight sheen, and video-timeline timecode motifs.

## 2. Color Palette
| Token | Hex / Value | Usage |
|---|---|---|
| `--background` | `#060608` | Primary obsidian canvas |
| `--foreground` | `#f4f4f7` | Primary crisp text |
| `--glass-bg` | `rgba(255, 255, 255, 0.035)` | Liquid glass card fill |
| `--glass-border` | `rgba(255, 255, 255, 0.13)` | Frosted panel border |
| `--glass-specular` | `rgba(255, 255, 255, 0.22)` | Top-edge specular highlight |
| `--accent-violet` | `#8b5cf6` | Primary creative accent & spotlight |
| `--accent-amber` | `#f59e0b` | Priority delivery, cinema warm glow |
| `--accent-cyan` | `#06b6d4` | Reels & social accent |
| Emerald CTA | `#10b981` | WhatsApp fastest action |

## 3. Typography
- **Display (`--font-display`)**: `Syne` (weights 600, 700, 800) — bold, edgy editorial headlines.
- **Body (`--font-sans`)**: `Plus Jakarta Sans` (weights 400–700) — high-legibility UI and body copy.
- **Mono (`--font-jetbrains`)**: `JetBrains Mono` (weights 400–600) — `REC` timecodes, `₹` pricing, durations, and badges.

## 4. Radii & Shadows
- **Cards**: `rounded-3xl` (`24px`)
- **Nested Panels / Rows**: `rounded-2xl` (`16px`)
- **Pills / Navbar / Buttons**: `rounded-full`
- **Glass Shadow**: `inset 0 1px 0 0 rgba(255,255,255,0.22), 0 20px 50px -12px rgba(0,0,0,0.65)`
