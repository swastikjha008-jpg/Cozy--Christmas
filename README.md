
<div align="center">

# 🎄 C O Z Y &nbsp; C H R I S T M A S 🎄

### 🎅 A magical Christmas night, brought to life.

*Snow-covered rooftops, glowing lights, and a little magic in the sky.*

❄️ ✦ 🎄 ✦ 🎅 ✦ 🦌 ✦ 🎁 ✦ ❄️

![Christmas](https://img.shields.io/badge/Season-Christmas-D42426?style=for-the-badge)
![Pixel Art](https://img.shields.io/badge/Style-Pixel_Art-165B33?style=for-the-badge)
![Wallpaper](https://img.shields.io/badge/Live-Wallpaper-E8B84A?style=for-the-badge&logoColor=black)
![Full HD](https://img.shields.io/badge/Resolution-Full_HD-183B56?style=for-the-badge)

<br/>

<img src="docs/preview.gif" alt="Cozy Christmas animated pixel art wallpaper" width="100%"/>

<br/>

**❄️ Falling Snow · 🛷 Santa's Flight · ✨ Christmas Magic**

[Features](#-christmas-magic) •
[Tech Stack](#-tech-stack) •
[Getting Started](#-getting-started) •
[Wallpaper Engine](#-wallpaper-engine)

<br/>

━━━━━━━━━━ ❄ ━━━━━━━━━━

</div>

## 🕯️ A Little Christmas Story

> The village sleeps beneath a blanket of snow.
> Christmas lights shimmer in the winter night,
> while Santa and his reindeer leave a trail of golden stars across the sky.

**Cozy Christmas** is an animated pixel-art wallpaper inspired by the warmth, nostalgia and magic of Christmas Eve.

A peaceful winter village comes alive with continuous snowfall, twinkling stars, glowing Christmas lights and Santa's magical journey through the night sky.

Built with lightweight web technologies and a love for pixel art.

**No distractions. Just a little Christmas magic.**

---

## 🎁 Christmas Magic

| | Feature | Experience |
|:---:|:---|:---|
| 🎅 | **Santa's Flight** | Watch Santa and his reindeer fly across the winter sky. |
| ✨ | **Magical Stardust** | Golden sparkling particles fade behind Santa's sleigh. |
| ❄️ | **Living Snowfall** | Continuous animated winter flurries. |
| 🎄 | **Festive Lighting** | Christmas tree lights bring warmth to the village. |
| ⭐ | **Twinkling Stars** | Subtle sparkles illuminate the night sky. |
| 🖼️ | **Pixel-Art Atmosphere** | Nostalgic artwork with a cozy winter aesthetic. |
| 🖥️ | **Fullscreen Rendering** | Full HD canvas with responsive viewport scaling. |
| 🛷 | **Recurring Flyby** | Santa returns 15 seconds after leaving the scene. |
| 🎮 | **Desktop Wallpaper** | Offline export compatible with Wallpaper Engine. |
| 🧣 | **Accessibility** | Respects reduced-motion preferences. |

---

## 🛷 Santa's Journey

<div align="center">

**✦　 ·　 ✧　 ·　 ⭐　 ·　 ✨　 ·　 🛷 🦌 🦌**

</div>

Santa makes his first appearance when the wallpaper opens, gliding from the right side of the sky to the left.

His sleigh leaves behind a magical trail of golden stardust, gradually fading into the winter night.

| Animation | Timing |
|:---|:---:|
| First appearance | On startup |
| Flight duration | 6 seconds |
| Time between flights | 15 seconds |
| Complete animation cycle | 21 seconds |
| Flight direction | Right → Left |
| Reindeer | 2 |
| Loop | Infinite |

The village remains peaceful while Santa continues his Christmas journey.

---

## 🧣 Tech Stack

<div align="center">

### 🎨 Rendering & Animation

![TypeScript](https://img.shields.io/badge/TypeScript-165B33?style=for-the-badge&logo=typescript&logoColor=white)
![Canvas](https://img.shields.io/badge/Canvas_2D-D42426?style=for-the-badge&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS3-E8B84A?style=for-the-badge&logo=css&logoColor=black)

### ⚙️ Development & Build

![Vite](https://img.shields.io/badge/Vite-D42426?style=for-the-badge&logo=vite&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-165B33?style=for-the-badge&logo=nodedotjs&logoColor=white)
![pnpm](https://img.shields.io/badge/pnpm-E8B84A?style=for-the-badge&logo=pnpm&logoColor=black)

### 🚀 Deployment & Distribution

![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-D42426?style=for-the-badge&logo=githubactions&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-165B33?style=for-the-badge&logo=github&logoColor=white)
![Wallpaper Engine](https://img.shields.io/badge/Wallpaper_Engine-E8B84A?style=for-the-badge&logo=steam&logoColor=black)

</div>

<br/>

> Built with native web technologies. No heavy frontend frameworks, backend servers or databases. Just art, mathematics and animation.

---

## 🌨️ Behind the Magic

### ❄️ Snowfall

A particle-based snowfall system creates a continuously animated winter atmosphere, bringing movement and depth to the snowy village.

### 🎅 Santa & His Reindeer

Custom pixel-art sprites bring Santa's sleigh and reindeer to life. The flight follows a recurring animation cycle across the night sky.

### ✨ Golden Stardust

Sparkling particles follow the sleigh, leaving a magical trail that gradually disappears into the darkness.

### 🎄 Christmas Lights

Animated festive lighting preserves the warm, nostalgic atmosphere of the original village artwork.

### 🖼️ Rendering

The original artwork is preserved as a lossless WebP and rendered on a 1920 × 1080 canvas.

Responsive scaling keeps the artwork and its animations aligned across different screen sizes.

---

## 🏡 Project Structure

```text
Cozy--Christmas/
│
├── 📂 public/
│   └── 🎨 Artwork & assets
│
├── 📂 src/
│   ├── 📂 config/
│   │   └── settings.ts
│   │
│   ├── 📂 effects/
│   │   ├── snowfall.ts
│   │   ├── santa-flight.ts
│   │   ├── sparkle-trail.ts
│   │   ├── star-twinkle.ts
│   │   └── tree-lights.ts
│   │
│   ├── 📂 engine/
│   ├── main.ts
│   └── style.css
│
├── 📂 docs/
│   └── preview.gif
│
├── 📂 scripts/
├── 📂 .github/
├── index.html
├── package.json
└── vite.config.ts
```

---

## 🧤 Getting Started

### Prerequisites

- Node.js 24 recommended
- pnpm 11

### 01 — Clone the repository

```bash
git clone https://github.com/swastikjha008-jpg/Cozy--Christmas.git
```

### 02 — Enter the Christmas village

```bash
cd Cozy--Christmas
```

### 03 — Install dependencies

```bash
pnpm install --frozen-lockfile
```

### 04 — Start the experience

```bash
pnpm dev
```

Open the local URL displayed in your terminal.

**And let the Christmas magic begin. 🎅**

### Production Build

```bash
pnpm build
pnpm preview
```

---

## 🖥️ Wallpaper Engine

Bring the Christmas village directly to your desktop.

Generate the standalone wallpaper:

```bash
pnpm build:wallpaper
```

1. Open the generated `wallpaper/index.html`.
2. Launch Wallpaper Engine.
3. Select **Create Wallpaper**.
4. Import the generated HTML file.
5. Apply the wallpaper and enjoy.

The offline export bundles the artwork and animations into a self-contained HTML file.

[Wallpaper Engine Import Guide](https://docs.wallpaperengine.io/en/web/first/gettingstarted.html)

---

## 🛷 Deployment

### GitHub Pages

1. Push the project to the `main` branch.
2. Navigate to **Settings → Pages**.
3. Set the source to **GitHub Actions**.
4. Run the **Deploy Silent Eve** workflow.
5. Open the published website.

### Static Hosting

Build the project:

```bash
pnpm build
```

Deploy the generated `dist/` directory to your preferred static hosting platform.

---

## 🎨 Customize Your Christmas

Make the winter village your own by exploring the animation configuration and effects.

| Configuration | Source |
|:---|:---|
| Animation settings | [`settings.ts`](src/config/settings.ts) |
| Snowfall | [`snowfall.ts`](src/effects/snowfall.ts) |
| Santa's flight | [`santa-flight.ts`](src/effects/santa-flight.ts) |
| Magical particles | [`sparkle-trail.ts`](src/effects/sparkle-trail.ts) |
| Star twinkling | [`star-twinkle.ts`](src/effects/star-twinkle.ts) |
| Christmas lights | [`tree-lights.ts`](src/effects/tree-lights.ts) |

Experiment with snowfall intensity, flight duration, particle effects and lighting to create your perfect Christmas night.

---

## 🌲 More Christmas Magic

Enjoyed this snowy village?

Explore my other animated Christmas wallpaper:

<div align="center">

[![Silent Eve](https://img.shields.io/badge/🎄_Explore-Silent_Eve-165B33?style=for-the-badge)](https://github.com/swastikjha008-jpg/silent-eve)

*A cozy wooden cabin, gently glowing Christmas lights, and snowfall beyond the window.*

</div>

---

## 🎨 Artwork

The original winter village artwork was supplied with the project brief. Custom Santa, sleigh, reindeer and particle animations are layered on top of the original scene.

---

<div align="center">


**May your nights be peaceful,  
your Christmas lights stay bright,  
and your code always compile.**

❄️　🎄　⭐　🎅　🦌　🎁　❄️

━━━━━━━━━━ ✦ ━━━━━━━━━━

![Christmas Spirit](https://img.shields.io/badge/Made_with_♥-Christmas_Spirit-D42426?style=for-the-badge)

*Always Building. Always Learning.*

<br/>

[![Star Repository](https://img.shields.io/badge/⭐_Spread_the_Magic-Star_this_Repository-E8B84A?style=for-the-badge)](https://github.com/swastikjha008-jpg/Cozy--Christmas)

*Every star makes Christmas a little brighter.*

</div>
