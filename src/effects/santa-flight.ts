import { artwork, flight, output, renderScale, visibleScene } from '../config/settings'
import { paintTrail } from './sparkle-trail'

export function makeSantaFlight(sprite: HTMLImageElement, foreground: HTMLImageElement) {
  const { duration, pause, width, height, frames } = flight
  const sky = document.createElement('canvas')
  sky.width = output.width
  sky.height = Math.ceil(foreground.naturalHeight * renderScale.y)
  const skyHeight = sky.height / renderScale.y
  const ctx = sky.getContext('2d')!
  ctx.imageSmoothingEnabled = false
  ctx.setTransform(renderScale.x, 0, 0, renderScale.y, 0, 0)
  const frameWidth = sprite.naturalWidth / frames
  const frameHeight = sprite.naturalHeight
  let viewport = visibleScene()
  addEventListener('resize', () => { viewport = visibleScene() })

  const x = (time: number) => {
    const start = viewport.right + 4
    const end = viewport.left - width - 5
    return start + (end - start) * time / duration
  }
  const y = (time: number) => {
    const distance = (time / duration) * 2 - 1
    return viewport.top + 13 + 45 * distance ** 2 + Math.sin(time * 2.7) * 1.4
  }

  return (target: CanvasRenderingContext2D, elapsed: number) => {
    const time = elapsed % (duration + pause)
    if (time > duration + 1.06) return

    ctx.clearRect(0, 0, artwork.width, skyHeight)
    paintTrail(ctx, time, duration, x, y, width)
    if (time < duration) {
      const frame = Math.floor(time * 7) % frames
      ctx.drawImage(sprite, frame * frameWidth, 0, frameWidth, frameHeight,
        Math.round(x(time)), Math.round(y(time)), width, height)
    }

    ctx.globalCompositeOperation = 'destination-out'
    ctx.drawImage(foreground, 0, 0)
    ctx.globalCompositeOperation = 'source-over'
    target.drawImage(sky, 0, 0, artwork.width, skyHeight)
  }
}
