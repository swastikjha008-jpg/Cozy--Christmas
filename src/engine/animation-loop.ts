type Render = (elapsed: number, delta: number, animate: boolean) => void

export function startAnimation(render: Render) {
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
  let request = 0
  let previous: number | undefined
  let elapsed = 0
  let slowFrames = 0
  let fallback = false

  function tick(now: number) {
    request = requestAnimationFrame(tick)
    const milliseconds = now - (previous ?? now)
    if (previous !== undefined && milliseconds < (fallback ? 30 : 12)) return

    if (!fallback && milliseconds > 0) {
      slowFrames = milliseconds > 22 ? slowFrames + 1 : Math.max(0, slowFrames - 2)
      fallback = slowFrames >= 60
    }

    previous = now
    const delta = Math.min(milliseconds / 1000, 0.05)
    elapsed += delta
    render(elapsed, delta, true)
  }

  function sync() {
    cancelAnimationFrame(request)
    previous = undefined

    if (reducedMotion.matches) render(elapsed, 0, false)
    else if (!document.hidden) request = requestAnimationFrame(tick)
  }

  document.addEventListener('visibilitychange', sync)
  reducedMotion.addEventListener('change', sync)
  sync()
}
