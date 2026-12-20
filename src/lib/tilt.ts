/**
 * Micro-tilt for `.tilt` cards. One delegated listener for the whole page eases each card toward
 * a small 3D lean (at most 1.75deg) and a 2px lift while a mouse or pen is over it, then eases it
 * back and clears the transform entirely, so text is never left on a composited layer at rest.
 * It sets no will-change, so the browser can redraw text sharply once the lean settles.
 * Off for touch, coarse pointers and anyone who prefers reduced motion.
 */
const MAX_DEG = 1.75
const LIFT_PX = 2
const EASE = 0.14

type State = { x: number; y: number; lift: number; tx: number; ty: number; tl: number; frame: number }

export function installTilt() {
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)')
  const still = window.matchMedia('(prefers-reduced-motion: reduce)')
  const states = new WeakMap<HTMLElement, State>()

  const step = (card: HTMLElement) => {
    const s = states.get(card)
    if (!s) return
    s.x += (s.tx - s.x) * EASE
    s.y += (s.ty - s.y) * EASE
    s.lift += (s.tl - s.lift) * EASE
    const settled =
      Math.abs(s.tx - s.x) < 0.01 && Math.abs(s.ty - s.y) < 0.01 && Math.abs(s.tl - s.lift) < 0.01
    if (settled && s.tl === 0) {
      card.style.transform = ''
      s.x = s.y = s.lift = 0
      s.frame = 0
      return
    }
    card.style.transform =
      `perspective(1100px) rotateX(${s.x.toFixed(3)}deg) rotateY(${s.y.toFixed(3)}deg) ` +
      `translateY(${(-LIFT_PX * s.lift).toFixed(2)}px)`
    s.frame = requestAnimationFrame(() => step(card))
  }

  const run = (card: HTMLElement, s: State) => {
    if (s.frame) return
    s.frame = requestAnimationFrame(() => step(card))
  }

  const release = (card: HTMLElement) => {
    const s = states.get(card)
    if (!s) return
    s.tx = s.ty = s.tl = 0
    run(card, s)
  }

  document.addEventListener(
    'pointermove',
    (event) => {
      if (event.pointerType === 'touch' || !fine.matches || still.matches) return
      const card = (event.target as Element | null)?.closest?.<HTMLElement>('.tilt')
      if (!card) return
      const rect = card.getBoundingClientRect()
      const nx = (event.clientX - rect.left) / rect.width - 0.5
      const ny = (event.clientY - rect.top) / rect.height - 0.5
      let s = states.get(card)
      if (!s) {
        s = { x: 0, y: 0, lift: 0, tx: 0, ty: 0, tl: 0, frame: 0 }
        states.set(card, s)
      }
      // The side under the pointer dips away a touch, as if pressed.
      s.tx = -ny * 2 * MAX_DEG
      s.ty = nx * 2 * MAX_DEG
      s.tl = 1
      run(card, s)
    },
    { passive: true },
  )

  document.addEventListener(
    'pointerout',
    (event) => {
      const card = (event.target as Element | null)?.closest?.<HTMLElement>('.tilt')
      if (!card || card.contains(event.relatedTarget as Node | null)) return
      release(card)
    },
    { passive: true },
  )

  // If the visitor switches on reduced motion mid-hover, settle every card at once.
  still.addEventListener('change', () => {
    document.querySelectorAll<HTMLElement>('.tilt').forEach(release)
  })
}
