# ✈️ FOCUS FLIGHT — MASTER ANTIGRAVITY PROMPT
### A Cinematic Study-Focus Experience Inspired by Flight Travel
---

> **Core Emotional Thesis:**
> *"Studying is a journey toward your future. Every session is a flight toward the life you're building."*

---

## 🎯 PROJECT VISION

Build a **premium cinematic study-focus web application** where users select a dream destination country, receive a personalized boarding pass, and enter an immersive flight simulation where their study timer is framed as real-time aircraft travel. The experience must feel like Apple-level polish fused with a luxury airline simulator — emotionally motivating, futuristic, and deeply atmospheric.

This is **not a productivity app**. It is a **cinematic emotional experience** that happens to track focus sessions.

---

## 🎨 VISUAL & DESIGN DIRECTION

### Aesthetic Identity
- **Theme:** Deep Space Navy / Midnight Cockpit
- **Feeling:** Premium first-class cabin meets NASA mission control meets cinematic sci-fi
- **Reference energy:** Apple Vision Pro spatial UI + Emirates first class + Interstellar film aesthetics
- **NOT:** Generic SaaS dark mode. No flat cards. No Bootstrap. No purple gradients on white.

### Color Palette
```
--void-black:      #03050F   (primary background — near-black with blue undertone)
--deep-space:      #080D1E   (secondary background)
--cockpit-navy:    #0D1530   (card/panel surfaces)
--horizon-blue:    #1A2850   (borders, subtle glows)
--thrust-blue:     #2563EB   (primary accent — electric flight blue)
--contrail-violet: #6366F1   (secondary accent — boarding pass gradient)
--altitude-cyan:   #22D3EE   (glowing flight paths, data highlights)
--cloud-white:     #F0F4FF   (primary text — slightly cool white)
--mist-gray:       #8B9CC8   (secondary text, labels)
--gold-class:      #F59E0B   (first class badge accent)
--atmosphere:      rgba(34, 211, 238, 0.08) (ambient glow overlay)
```

### Typography System
```
Display/Hero:    "Bebas Neue" or "Orbitron" — bold, wide, futuristic numerals for the countdown
Headings:        "DM Sans" SemiBold — clean, modern, premium
Body/Labels:     "Space Mono" — monospaced for flight data, distances, coordinates (authentic aviation feel)
Boarding Pass:   "Courier Prime" — classic ticket/terminal authenticity
Accent/Brand:    Custom letterspace on "FOCUS FLIGHT" wordmark — wide tracking, uppercase
```

### Visual Atmosphere
- Full-viewport **animated starfield** background (canvas-based, parallax-responsive)
- **Volumetric glow** on interactive elements — no flat shadows, only bloom effects
- **Noise grain overlay** at 3–5% opacity across all backgrounds for film texture
- Glassmorphism panels: `backdrop-filter: blur(20px)` with `border: 1px solid rgba(255,255,255,0.08)`
- Ambient **aurora borealis light bands** subtly animating behind hero content
- All data readouts styled as **aviation instruments** — monospace, green/cyan on dark

---

## 🗺️ APP STRUCTURE & SCREENS

### Screen 1 — LAUNCH / ENTRY
**Experience:** Landing in a dark cockpit. Stars breathe slowly. A single glowing airplane silhouette fades in from the center.

**Elements:**
- Full-screen animated starfield (Three.js particle system or tsParticles)
- Slow zoom on Earth from space (CSS transform scale animation, 20s loop)
- Brand wordmark fades in: `FOCUS FLIGHT` — wide-tracked, glowing white
- Tagline: `"YOUR STUDY JOURNEY AWAITS"` — small caps, mist-gray
- CTA: `→ Begin Your Journey` — pulsing hover glow, no border, just light

**Animation:** Everything enters with staggered opacity + translateY(20px) easing over 800ms. Stars twinkle independently.

---

### Screen 2 — ROUTE SELECTION (Onboarding)
**Experience:** A floating card materializes from darkness — like a holographic display in a cockpit.

**Panel Design:**
- Dark glassmorphism card, centered, max-width 480px
- `FOCUS FLIGHT` logo top-center with airplane emoji animation (rocket-to-plane morph)
- Section label: `"YOUR STUDY JOURNEY AWAITS"` — uppercase, letter-spaced, thrust-blue

**Departure Dropdown:**
- Label: `DEPARTURE` in small-caps mist-gray
- Dark pill dropdown with subtle blue glow on focus
- Auto-populated to user's nearest major hub (IP geolocation) or manual override
- Airports listed as: `New York (JFK)`, `London (LHR)`, `Tokyo (NRT)` etc.
- Swap button (⇄) between departure/destination — rotates 180° on click with spring animation

**Destination Dropdown:**
- Label: `DESTINATION`
- Curated list of ~40 aspirational cities worldwide, each representing a dream/goal
- Grouped by continent with emoji flags
- On selection: flight data dynamically calculates and animates in

**Flight Data Row (appears after city selection):**
- Three pill badges: `DISTANCE — 11,089 km` | `EST. FLIGHT — 12h 19m` | `MILES — 6,890 mi`
- Numbers count up from 0 with easing (CountUp.js animation)
- Subtle shimmer/scan-line animation across badges on load

**Focus Time Adjuster:**
- Label: `ADJUST FOCUS TIME`
- `-` / `+` buttons with haptic-style click feedback (CSS scale: 0.95 → 1 on active)
- Time display centered: `12h 19m` — defaults to real flight time, adjustable in 15-min increments
- Gentle pulse on the time display when changed

**CTA Button:**
- `→ View Boarding Pass`
- Full-width, gradient from thrust-blue to contrail-violet
- On hover: glow intensifies, slight lift (translateY: -2px), shadow blooms
- On click: button collapses inward, screen transitions to boarding pass

---

### Screen 3 — BOARDING PASS
**Experience:** A premium physical boarding pass materializes from the center of the screen.

**Card Design:**
- White-on-deep background card with **tear-line perforation** in the middle
- Top half: gradient header (thrust-blue → contrail-violet) with flight number `FF 501`
- Subtext: `"Business & Focus Class"`

**Pass Content:**
- `JFK` ——✈—— `ICN` in large Orbitron/display font
- City names below: `New York` → `Seoul`
- Flight duration centered: `12h 19m`
- Passenger: `Student` (customizable)
- Gate: `F12` — randomized for fun
- Seat: `1A` — always first class (aspirational)
- Barcode: SVG-generated unique barcode per session

**Animation Sequence:**
1. Card slides up from bottom (500ms, spring easing)
2. Barcode scans with a green laser line animation
3. Stamp effect: `BOARDING` diagonal stamp fades in with rotation
4. Ticket perforation "tears" with a CSS clip-path animation

**Options:**
- `→ Begin Boarding` CTA (full-width gradient button)
- `← Change Route` text link below

**Share Feature:** Generate a PNG of the boarding pass for social sharing (html2canvas)

---

### Screen 4 — FLIGHT MODE (Core Experience)
**Experience:** Full immersion. The screen transforms into a cockpit window looking out at the world below.

**Background:**
- **Aerial photography** video loop (royalty-free from Pexels/Coverr) — lush landscapes, ocean, clouds, cities at night — changes dynamically based on flight progress
- Layered parallax: far clouds move slower than near clouds
- Time-of-day simulation: background tint shifts from dawn-orange → blue-noon → amber-dusk → night-black over the session duration

**HUD Overlay (aviation heads-up display):**
- Top-left: `JFK → ICN` in monospace with animated chevron
- Top-center: Flight number `FF 501`
- Top-right: `🔊 Cabin Sound` toggle button

**Center Stage:**
- Airplane silhouette icon (SVG) floating above the countdown — very subtle bobbing animation (translateY 3px, 4s loop)
- Small text: `✈ IN FLIGHT · CRUISING ALTITUDE 38,000 FT`
- **Massive countdown timer:** `12:18:57` — Orbitron font, 96px+, cloud-white
- Below: `REMAINING FLIGHT TIME` label in small-caps

**Progress Bar (Flight Path):**
- Full-width bar: `JFK ————[✈]——————— ICN`
- Airplane icon slides from left to right as time elapses
- Glowing contrail trail behind the icon (CSS gradient, fades)
- Percentage marker at center: `0%` → `100%`

**Stats Row (bottom panel):**
- `DISTANCE: 11,089 km` | `ELAPSED: 0:03` | `SESSIONS TODAY: 1`
- All in Space Mono monospace with altitude-cyan color

**Ambient Sounds (Web Audio API):**
- Background: Cabin ambience (engine hum, air conditioning)
- Toggleable: Rain on window / thunderstorm / silent
- Subtle UI interaction sounds (chime on timer milestone)

**Milestone Notifications (non-intrusive toast):**
- "🛫 Takeoff! Your session has begun."
- "✈️ You've crossed the Atlantic! 4 hours in."
- "🌏 Approaching Seoul — 30 minutes remaining."
- "🛬 Landed! Session complete. You've arrived."
- Each styled as an aviation announcement overlay (slide from top, auto-dismiss)

---

### Screen 5 — ARRIVAL / SESSION COMPLETE
**Experience:** Cinematic landing sequence.

- Aerial approach video: city lights at night, runway lights
- `YOU'VE ARRIVED` in massive display type
- Destination city name glows in: `SEOUL`
- Session stats card: Total time, Focus score, Distance "traveled"
- CTA: `Book Next Flight` (new session) or `View Flight Log` (history)
- Confetti burst in flight-blue and white on arrival

---

## 🌍 ANIMATED WORLD MAP

**Technology:** Mapbox GL JS (free tier) or D3.js with GeoJSON

**Behavior:**
- 3D globe view, dark oceanic theme, minimal land outlines in blue-gray
- **Flight path arc** drawn between departure and destination — animated dashed line with glow
- Airplane icon travels the arc in real-time, matching session progress
- On hover over destination: country card floats up (flag, capital, timezone, fun fact)
- Globe slowly rotates when idle; locks to flight path during session
- Subtle **city light bloom** on night side of globe

**Styling:**
- Ocean: `#03050F` (void black)
- Land: `#0D1A3A` (deep navy)
- Country borders: `#1A3060` (subtle)
- Flight path: animated dashed line in altitude-cyan with glow filter
- Airplane: white SVG icon, rotates to match bearing

---

## ⚡ ANIMATIONS & MOTION SYSTEM

### Core Principles
- **Easing Philosophy:** All animations use custom cubic-bezier curves — never linear. Primary easing: `cubic-bezier(0.16, 1, 0.3, 1)` (snappy enter, smooth settle)
- **Duration Scale:** Micro: 120ms | Short: 300ms | Medium: 500ms | Long: 800ms | Cinematic: 1200ms+
- **Stagger Pattern:** All list/grid reveals stagger children at 60ms increments

### Key Animation Moments
```
Page Enter:       Starfield fades in (1200ms) → logo materializes (800ms) → CTA appears (600ms)
Card Appear:      Scale from 0.92 + opacity 0 → 1 over 500ms with spring
Dropdown Open:    Height 0 → auto with stagger on items (CSS max-height + opacity)
City Select:      Flight data numbers count up (CountUp.js, 800ms)
Board Pass In:    Slide up + rotation from -2deg → 0deg (spring, 600ms)
Barcode Scan:     Green laser translateX(-100% → 100%) over 1000ms
Flight Mode:      Parallax video cross-fade on background change (1500ms opacity)
Timer:            Digit flip animation (CSS 3D rotateX) on second change
Progress Plane:   Smooth translateX with cubic easing, updates every 10s
Arrival:          Full-screen overlay fade white → reveal stats (cinematic, 2000ms)
```

### Micro-interactions
- All buttons: scale(0.97) on active, translateY(-1px) on hover + shadow bloom
- Dropdown items: highlight row on hover with left-border accent slide-in
- Toggle switches: smooth track slide with thumb scaling
- Input focus: border color transitions + outer glow pulse (one animation, settles)
- Airplane emoji in navigation: slight wobble on route change

---

## 🔊 SOUND DESIGN

**Strategy:** Opt-in ambient audio with tasteful UI chimes. Never autoplay without user gesture.

**Audio Layers:**
- `cabin-ambient.mp3` — low engine hum, air pressure, subtle creaks (loopable, 5-min)
- `rain-window.mp3` — rain on aircraft window + thunder (loopable)
- `city-approach.mp3` — distant city sounds, landing gear (played at 90% session)
- `arrival-chime.mp3` — soft bell sequence on session completion
- `boarding-ding.mp3` — classic airline "ding" on boarding pass generation
- `ui-click.mp3` — subtle tactile click for button interactions (optional, user toggle)

**Implementation:** Web Audio API with GainNode for crossfading. Howler.js for sprite management.

**Controls:** Volume knob in HUD (circular range input, styled like a cockpit dial)

---

## 📱 RESPONSIVE DESIGN

### Mobile-First Breakpoints
```
Mobile:   < 640px   (primary design target — most users on mobile)
Tablet:   640–1024px
Desktop:  > 1024px
Wide:     > 1440px
```

### Mobile Adaptations
- Route selection card: full-screen with bottom-sheet-style entry animation
- Boarding pass: full-screen modal with scroll
- Flight mode: countdown fills 60% of viewport, stats collapse to icon row
- World map: hidden on mobile < 640px, replaced by animated flight-path arc illustration
- HUD: simplified to just departure → destination + timer
- Touch gestures: swipe up to reveal stats panel, tap airplane to get fun fact

### Tablet Behavior
- Split view: map on left (40%), session card on right (60%)
- Boarding pass in modal overlay

### Desktop Behavior
- Full ambient experience, map + stats in sidebar
- Floating HUD elements possible
- Wide countdown timer fills hero stage

---

## 🛠️ RECOMMENDED TECH STACK

### Core Framework
```
React 18 + TypeScript        — Component architecture, type safety
Next.js 14 (App Router)      — SSR, routing, performance
```

### Animation Libraries
```
Framer Motion 11             — Page transitions, spring animations, layout animations
GSAP 3 (GreenSock)           — Complex timeline animations (boarding pass, arrival)
React Spring                 — Physics-based micro-interactions
CountUp.js                   — Number counting animations (flight data)
tsParticles                  — Starfield, particle effects
```

### Map & Globe
```
Mapbox GL JS                 — 3D globe, custom dark style, flight path drawing
React Map GL                 — React wrapper for Mapbox
D3.js                        — Arc calculations, path animations
Turf.js                      — Geospatial calculations (great circle routes)
```

### Audio
```
Howler.js                    — Cross-browser audio, sprite management
Tone.js                      — If generative ambient sound is desired
```

### UI & Styling
```
Tailwind CSS v4              — Utility-first, custom design tokens
CSS Custom Properties         — Runtime theming, animation variables
shadcn/ui                    — Base components (heavily customized)
Radix UI                     — Accessible dropdown primitives
```

### Data & Utils
```
date-fns                     — Duration formatting, time calculations
great-circle-distance        — Real flight distance calculations
html2canvas + jsPDF           — Boarding pass export/download
react-hot-toast              — Flight milestone notifications
zustand                      — Session state management
```

### Performance
```
Next.js Image Optimization   — Video poster frames, flags, icons
Bundle Analyzer              — Keep JS under 200KB initial load
Intersection Observer         — Lazy-animate off-screen elements
requestAnimationFrame         — All canvas/timer updates
Web Workers                  — Background timer accuracy
```

---

## 🗂️ DATA ARCHITECTURE

### Airport/City Database
```typescript
interface City {
  code: string          // "JFK"
  name: string          // "New York"
  country: string       // "United States"
  flag: string          // "🇺🇸"
  continent: string     // "North America"
  coordinates: [number, number]  // [-73.7789, 40.6413]
  timezone: string      // "America/New_York"
  funFact: string       // "Home to the Statue of Liberty"
  backgroundVideo: string  // URL to aerial footage
}
```

### Session State
```typescript
interface FocusSession {
  id: string
  departure: City
  destination: City
  flightDurationSeconds: number
  adjustedDurationSeconds: number
  startedAt: Date
  completedAt?: Date
  status: 'boarding' | 'in-flight' | 'arrived' | 'aborted'
  milestonesHit: string[]
}
```

### Progress Calculation
```typescript
const progressPercent = (elapsed / totalDuration) * 100
const currentCoords = interpolateGreatCircle(departure, destination, progressPercent / 100)
const distanceRemaining = totalDistance * (1 - progressPercent / 100)
```

---

## 🎮 FOCUS SESSION LOGIC

### Session Flow State Machine
```
IDLE → ROUTE_SELECTION → BOARDING_PASS → IN_FLIGHT → ARRIVED
                    ↓                         ↓
               CHANGE_ROUTE              SESSION_PAUSED
```

### Timer Architecture
- Use `Web Worker` + `SharedArrayBuffer` for drift-free timer accuracy
- Persist session start timestamp to `localStorage` — survives tab refresh
- Detect tab visibility changes: dim overlay + pause option when tab hidden
- Auto-resume on tab return with elapsed time reconciliation

### Milestone Engine
```
at 0%:    "🛫 Takeoff complete. Focus mode engaged."
at 25%:   Custom landmark message based on route (e.g., "Crossing the Pacific")
at 50%:   "✈ Halfway there! You're unstoppable."
at 75%:   Custom approach message ("Descending toward Seoul")
at 90%:   "🌆 Final approach — 10% remaining. Land strong."
at 100%:  "🛬 Arrived! Session complete."
```

### Session Persistence
- Store all sessions in `IndexedDB` (idb-keyval)
- Session log shows "Flight Log" — table of past routes, durations, dates
- Streak system: consecutive daily sessions = "Flight Streak" badge
- Total distance "traveled" across all sessions in km

---

## 📊 DASHBOARD / FLIGHT LOG

**Route:** `/log` or collapsible side panel

**Design:** Aviation log book aesthetic — dark table with monospace data, flight numbers, status badges

**Content:**
- Table: Date | Route | Duration | Status (Arrived / Aborted)
- Summary cards: Total hours focused | Total km traveled | Countries visited | Current streak
- Heatmap calendar (GitHub-style but styled as a flight route grid)
- "Most Visited" destination card

---

## 🌟 PREMIUM INTERACTION DETAILS

- **Cursor:** Custom SVG airplane cursor that rotates to match mouse movement direction
- **Scroll behavior:** Smooth momentum scrolling, parallax on scroll in desktop
- **Loading states:** Skeleton screens styled as boarding pass outlines (shimmer animation)
- **Error states:** "Turbulence detected" with shake animation, red HUD overlay
- **Empty state:** "No flights yet — choose your destination" with floating plane illustration
- **Focus trap during session:** ESC prompts "Abort Flight?" confirmation modal
- **Keyboard shortcuts:** `Space` to pause, `M` to mute, `F` for fullscreen
- **Dark/light mode:** Exclusively dark. Light mode is not available. ("We fly by night.")

---

## 🚀 PERFORMANCE OPTIMIZATION

```
Code Splitting:       Dynamic import() for Map, GSAP, heavy components
Video Strategy:       Use <video> with preload="none", load on user interaction
Image Strategy:       WebP for all assets, SVG for all icons and illustrations
Font Loading:         preconnect + font-display: swap + subset only used glyphs
Animation Budget:     Max 60fps enforced, GPU-composited properties only (transform, opacity)
Canvas Optimization:  Off-screen canvas for starfield, requestAnimationFrame throttled
Bundle Size Target:   < 150KB JS initial, < 50KB CSS
Lighthouse Target:    90+ Performance, 100 Accessibility, 100 Best Practices
```

---

## 🎭 EMOTIONAL DESIGN LANGUAGE

Every interaction should trigger an emotional response:

| Moment | Emotion | Design Response |
|--------|---------|-----------------|
| App opens | Wonder | Starfield breathes, vast darkness |
| City selected | Anticipation | Flight data counts up, excitement builds |
| Boarding pass appears | Pride | Premium ticket, "First Class", your name |
| Session begins | Commitment | Cinematic transition, you've taken off |
| Milestone hit | Momentum | Toast notification, progress visible |
| Session ends | Accomplishment | Arrival fanfare, stats revealed |
| Log viewed | Reflection | Your journey so far, distance traveled |

**Core Design Principle:** Every pixel should answer the question: *"Does this make the student feel like they're going somewhere meaningful?"*

---

## 💡 PREMIUM UI INSPIRATIONS

- **Linear.app** — Animation timing, transition polish
- **Stripe.com** — Gradient usage, card depth, premium feel
- **Vercel.com** — Dark mode mastery, typography scale
- **Apple.com** — Hero text sizing, scroll reveals, breathing room
- **Emirates First Class** — Gold accents, exclusivity language, "1A" seat
- **FlightRadar24** — Data visualization, map aesthetics
- **Interstellar (film)** — Deep space palette, monumental typography
- **StudyFetch.com** (the reference app) — Concept validation, boarding pass flow

---

## 📋 IMPLEMENTATION PRIORITY ORDER

```
Phase 1 — Core Shell:
  ✅ Dark starfield landing page
  ✅ Route selection card (2 dropdowns + flight data)
  ✅ Focus timer (full-screen countdown)

Phase 2 — Premium Layer:
  ✅ Boarding pass screen with animation
  ✅ Aerial video background in flight mode
  ✅ Milestone notification system
  ✅ Arrival screen

Phase 3 — Immersion:
  ✅ World map with animated flight path
  ✅ Ambient sound system
  ✅ Session persistence + flight log

Phase 4 — Polish:
  ✅ Custom cursor
  ✅ Boarding pass PNG export
  ✅ Streak system + gamification
  ✅ PWA support (installable on mobile)
```

---

## 🎬 FINAL ANTIGRAVITY GENERATION INSTRUCTION

> **Build a premium cinematic study-focus web application called "Focus Flight."**
>
> The app uses real-world flight routes as focus session timers. Users select a departure city and dream destination, receive a premium boarding pass (Flight FF 501, Seat 1A, First Class), then enter an immersive flight simulation where a massive countdown timer shows remaining study time over cinematic aerial video backgrounds.
>
> **Visual DNA:** Deep space navy backgrounds (#03050F), electric blue accents (#2563EB), Orbitron display font for the countdown, Space Mono for flight data. Glassmorphism cards. Animated starfield. Aurora glow. Grain texture overlay. Zero light mode. Premium airline aesthetic fused with NASA mission control.
>
> **Motion DNA:** Framer Motion spring animations throughout. Cards materialize from darkness. Numbers count up on city selection. Boarding pass slides up with barcode laser scan. Timer digits flip on second change. Airplane icon traverses the screen progress bar in real time.
>
> **Emotional DNA:** Every screen should make the user feel they are physically traveling toward their future. Studying = flying. Sessions = flights. Completion = arrival. Distance = growth.
>
> Build mobile-first, React + TypeScript + Tailwind, with Mapbox for the animated globe, Howler.js for cabin ambience, and GSAP for the cinematic arrival sequence.
>
> **The result must not look like a productivity app. It must feel like boarding a flight.**

---

*Generated for Google Antigravity — FocusFlight v1.0 Master Build Prompt*
*Designed for maximum cinematic impact and emotional resonance.*
*"Your next study session departs in: 00:00:03"*
