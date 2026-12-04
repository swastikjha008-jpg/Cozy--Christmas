const stars = [
  [148, 57], [229, 38], [274, 59], [308, 48], [320, 102], [350, 19],
  [403, 40], [470, 31], [502, 46], [544, 69], [614, 9], [690, 22],
]

export function paintStars(ctx: CanvasRenderingContext2D, time: number) {
  stars.forEach(([x, y], index) => {
    const pulse = Math.max(0, Math.sin(time * (0.58 + index * 0.015) + index * 2.4)) ** 3
    ctx.globalAlpha = pulse * 0.52
    ctx.fillStyle = index === 4 ? '#ffd98e' : '#d5e7ff'
    ctx.fillRect(x, y, 1, 1)
    if (pulse > 0.65) {
      ctx.globalAlpha = pulse * 0.17
      ctx.fillRect(x - 1, y, 3, 1)
      ctx.fillRect(x, y - 1, 1, 3)
    }
  })
  ctx.globalAlpha = 1
}
