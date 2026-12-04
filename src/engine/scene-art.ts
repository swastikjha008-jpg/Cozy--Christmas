import { output } from '../config/settings'

export function drawScene(canvas: HTMLCanvasElement, image: HTMLImageElement) {
  const source = document.createElement('canvas')
  const width = source.width = image.naturalWidth
  const height = source.height = image.naturalHeight
  const ctx = source.getContext('2d', { willReadFrequently: true })
  if (!ctx) return
  ctx.drawImage(image, 0, 0)

  const pixels = ctx.getImageData(0, 0, width, height)
  const { data } = pixels
  const luminance = new Float32Array(width * height)
  for (let i = 0; i < luminance.length; i++) {
    luminance[i] = data[i * 4] * 0.21 + data[i * 4 + 1] * 0.72 + data[i * 4 + 2] * 0.07
  }

  // Recover edge contrast softened by the JPEG while leaving flat sky and snow smooth.
  for (let y = 2; y < height - 2; y++) {
    for (let x = 2; x < width - 2; x++) {
      const i = y * width + x
      const mid = luminance[i]
      const near = (luminance[i - 1] + luminance[i + 1] +
        luminance[i - width] + luminance[i + width]) * 0.25
      const wide = (luminance[i - 2] + luminance[i + 2] +
        luminance[i - width * 2] + luminance[i + width * 2]) * 0.25
      const detail = mid - (near * 0.46 + wide * 0.54)
      const boost = Math.min(30, Math.max(0, Math.abs(detail) - 2.5) * 1.36) * Math.sign(detail)
      for (let channel = 0; channel < 3; channel++) data[i * 4 + channel] += boost
    }
  }

  ctx.putImageData(pixels, 0, 0)
  canvas.width = output.width
  canvas.height = output.height
  const screen = canvas.getContext('2d', { alpha: false })
  if (!screen) return
  screen.imageSmoothingEnabled = false
  screen.drawImage(source, 0, 0, output.width, output.height)
  canvas.hidden = false
}
