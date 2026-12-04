const interval = 0.064
const maxAge = 1.06
const gold = ['#fff1bf', '#ffd780', '#e9a867']

function noise(seed: number) {
  const number = Math.sin(seed * 127.1 + 31.7) * 43758.5453
  return number - Math.floor(number)
}

export function paintTrail(
  ctx: CanvasRenderingContext2D, time: number, duration: number,
  flightX: (time: number) => number, flightY: (time: number) => number,
  width: number,
) {
  const last = Math.floor(Math.min(time, duration) / interval)
  const first = Math.max(0, Math.ceil((time - maxAge) / interval))
  for (let index = first; index <= last; index++) {
    if (index % 7 === 4) continue
    const born = index * interval
    const age = time - born
    const life = 0.56 + noise(index) * 0.5
    if (age >= life) continue

    const spread = noise(index + 60) - 0.5
    const x = Math.round(flightX(born) + width - 4 + age * (14 + noise(index + 15) * 7))
    const y = Math.round(flightY(born) + 25 + spread * (8 + age * 29) + age * 6)
    const fade = 1 - age / life
    ctx.globalAlpha = fade * (0.55 + noise(index + 33) * 0.45)
    ctx.fillStyle = gold[index % gold.length]
    ctx.fillRect(x, y, 1, 1)
    if (index % 3 === 0 && fade > 0.23) {
      ctx.globalAlpha *= 0.64
      ctx.fillRect(x - 1, y, 3, 1)
      ctx.fillRect(x, y - 1, 1, 3)
    }
  }
  ctx.globalAlpha = 1
}
