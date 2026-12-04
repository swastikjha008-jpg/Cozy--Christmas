import { artwork, random } from '../config/settings'

const layers = [
  { count: 100, speed: [23, 41], opacity: [0.22, 0.46], size: 1 },
  { count: 69, speed: [39, 62], opacity: [0.3, 0.68], size: 1 },
  { count: 34, speed: [57, 86], opacity: [0.42, 0.83], size: 2 },
]

export function makeSnowfall() {
  const flakes = layers.flatMap((layer, depth) => Array.from({ length: layer.count }, () => ({
    x: random(0, artwork.width),
    y: random(0, artwork.height),
    fall: random(layer.speed[0], layer.speed[1]),
    alpha: random(layer.opacity[0], layer.opacity[1]),
    size: layer.size,
    phase: random(0, Math.PI * 2),
    cross: depth === 2 && Math.random() < 0.23,
  })))

  return (ctx: CanvasRenderingContext2D, time: number, delta: number) => {
    const wind = -10 + Math.sin(time * 0.72) * 5
    ctx.fillStyle = '#e2efff'

    for (const flake of flakes) {
      flake.y += flake.fall * delta
      flake.x += (wind + Math.sin(time * 1.15 + flake.phase) * 9) * delta
      if (flake.y > artwork.height + 6) {
        flake.y = -5
        flake.x = random(0, artwork.width)
      }
      if (flake.x < -5) flake.x += artwork.width + 10
      if (flake.x > artwork.width + 5) flake.x -= artwork.width + 10
      const x = Math.round(flake.x)
      const y = Math.round(flake.y)
      ctx.globalAlpha = flake.alpha
      if (flake.cross) {
        ctx.fillRect(x + 1, y, 1, 3)
        ctx.fillRect(x, y + 1, 3, 1)
      } else {
        ctx.fillRect(x, y, flake.size, flake.size)
      }
    }
    ctx.globalAlpha = 1
  }
}
