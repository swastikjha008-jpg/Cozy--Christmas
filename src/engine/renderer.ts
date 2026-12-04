import { output, renderScale } from '../config/settings'
import { makeSantaFlight } from '../effects/santa-flight'
import { makeSnowfall } from '../effects/snowfall'
import { paintStars } from '../effects/star-twinkle'
import { makeTreeLights } from '../effects/tree-lights'

export function makeRenderer(canvas: HTMLCanvasElement, sprite: HTMLImageElement, foreground: HTMLImageElement) {
  canvas.width = output.width
  canvas.height = output.height
  const ctx = canvas.getContext('2d')
  if (!ctx) return

  const snow = makeSnowfall()
  const glows = makeTreeLights()
  const santa = makeSantaFlight(sprite, foreground)

  return (elapsed: number, delta: number, animate: boolean) => {
    ctx.resetTransform()
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    if (!animate) return
    ctx.setTransform(renderScale.x, 0, 0, renderScale.y, 0, 0)
    paintStars(ctx, elapsed)
    snow(ctx, elapsed, delta)
    glows(ctx, elapsed)
    santa(ctx, elapsed)
  }
}
