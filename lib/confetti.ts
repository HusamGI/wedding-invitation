/**
 * spawnConfetti()
 *
 * Launches a confetti burst from the top of the viewport.
 * Call it anytime — on page load, after RSVP, on button click, etc.
 *
 * Options:
 *   count   — number of pieces  (default: 80)
 *   colors  — array of hex/rgb  (default: wedding palette)
 *   spread  — duration range in seconds [min, max]  (default: [2, 4])
 */

export interface ConfettiOptions {
  count?: number
  colors?: string[]
  spread?: [number, number]
}

const DEFAULT_COLORS = [
  '#C9A96E', // gold
  '#D4A0A0', // rose
  '#8A9E8A', // sage
  '#FAF6F0', // ivory
  '#A07840', // gold dark
  '#E4D9CC', // warm grey
]

export function spawnConfetti(options: ConfettiOptions = {}): void {
  // SSR / non-browser guard
  if (typeof document === 'undefined') return

  const {
    count  = 80,
    colors = DEFAULT_COLORS,
    spread = [2, 4],
  } = options

  // Inject keyframe once
  const STYLE_ID = '__confetti_keyframes__'
  if (!document.getElementById(STYLE_ID)) {
    const style = document.createElement('style')
    style.id = STYLE_ID
    style.textContent = `
      @keyframes __confetti_fall__ {
        to {
          transform: translateY(110vh) rotate(720deg);
          opacity: 0;
        }
      }
    `
    document.head.appendChild(style)
  }

  const fragment = document.createDocumentFragment()

  for (let i = 0; i < count; i++) {
    const el = document.createElement('div')
    const size = 4 + Math.random() * 8
    const color = colors[Math.floor(Math.random() * colors.length)]
    const duration = spread[0] + Math.random() * (spread[1] - spread[0])
    const delay = Math.random() * 1.4
    const isRound = Math.random() > 0.4

    Object.assign(el.style, {
      position:        'fixed',
      top:             '-12px',
      left:            `${Math.random() * 100}vw`,
      width:           `${size}px`,
      height:          `${size}px`,
      background:      color,
      borderRadius:    isRound ? '50%' : '2px',
      pointerEvents:   'none',
      zIndex:          '99999',
      animation:       `__confetti_fall__ ${duration}s ${delay}s linear forwards`,
    })

    el.addEventListener('animationend', () => el.remove(), { once: true })
    fragment.appendChild(el)
  }

  document.body.appendChild(fragment)
}
