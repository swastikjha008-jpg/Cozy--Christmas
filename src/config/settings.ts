export const artwork = { width: 734, height: 413 }
export const output = { width: 1920, height: 1080 }
export const renderScale = { x: output.width / artwork.width, y: output.height / artwork.height }
export const flight = { duration: 6, pause: 15, width: 128, height: 39, frames: 4 }

export function visibleScene() {
  const scale = Math.max(innerWidth / output.width, innerHeight / output.height)
  const width = innerWidth / scale / renderScale.x
  const height = innerHeight / scale / renderScale.y
  const position = innerWidth <= innerHeight ? 0.34 : 0.5
  const left = (artwork.width - width) * position
  const top = (artwork.height - height) * 0.18

  return { left, right: left + width, top, height }
}

export const random = (min: number, max: number) => min + Math.random() * (max - min)
