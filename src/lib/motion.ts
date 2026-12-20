/** The one easing curve used across the site: quick out, soft landing. */
export const EASE = [0.22, 1, 0.36, 1] as const

export const tween = (duration = 0.28) => ({ duration, ease: EASE })
