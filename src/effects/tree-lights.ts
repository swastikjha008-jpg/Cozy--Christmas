const lights = [
  [204, 38, 13, 0.3], [187, 76, 6, 0.7], [224, 86, 6, 0.64],
  [171, 114, 7, 0.68], [224, 105, 8, 0.59], [158, 151, 7, 0.62],
  [225, 150, 8, 0.67], [253, 159, 7, 0.59], [243, 178, 8, 0.55],
  [153, 198, 7, 0.56], [195, 218, 8, 0.7], [265, 213, 7, 0.67],
  [147, 244, 7, 0.66], [189, 252, 8, 0.63], [250, 244, 7, 0.6],
  [273, 254, 8, 0.59], [207, 283, 9, 0.65],
  [120, 160, 20, 0.75], [448, 186, 16, 0.74], [677, 255, 22, 0.76],
]

export function makeTreeLights() {
  const sprites = lights.map(([x, y, radius, rate], index) => {
    const sprite = document.createElement('canvas')
    sprite.width = radius * 2
    sprite.height = radius * 2
    const ctx = sprite.getContext('2d')!
    const glow = ctx.createRadialGradient(radius, radius, 0, radius, radius, radius)
    glow.addColorStop(0, 'rgba(255, 219, 124, .43)')
    glow.addColorStop(0.4, 'rgba(251, 170, 69, .18)')
    glow.addColorStop(1, 'transparent')
    ctx.fillStyle = glow
    ctx.fillRect(0, 0, sprite.width, sprite.height)
    return { sprite, x: x - radius, y: y - radius, rate, phase: index * 2.38 }
  })

  return (ctx: CanvasRenderingContext2D, time: number) => {
    for (const light of sprites) {
      ctx.globalAlpha = 0.16 + 0.39 * (1 + Math.sin(time * light.rate + light.phase)) / 2
      ctx.drawImage(light.sprite, light.x, light.y)
    }
    ctx.globalAlpha = 1
  }
}
