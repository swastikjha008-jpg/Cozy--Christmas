import './style.css'
import { startAnimation } from './engine/animation-loop'
import { makeRenderer } from './engine/renderer'
import { drawScene } from './engine/scene-art'

async function start() {
  const artwork = document.querySelector<HTMLImageElement>('.artwork')!
  const sprite = document.querySelector<HTMLImageElement>('.sprites')!
  const foreground = document.querySelector<HTMLImageElement>('.occlusion')!
  const backdrop = document.querySelector<HTMLCanvasElement>('.scene-art')!
  const canvas = document.querySelector<HTMLCanvasElement>('.effects')!
  await Promise.all([artwork.decode(), sprite.decode(), foreground.decode()])
  drawScene(backdrop, artwork)

  const render = makeRenderer(canvas, sprite, foreground)
  if (render) startAnimation(render)
}

void start().catch(error => console.error('Silent Eve could not load the village animation.', error))
