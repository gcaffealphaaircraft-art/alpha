
import { useEffect, useRef } from 'react'

export default function WinterAnimation({ duration = 12000 }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')

    if (!ctx) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }

    let snowflakes = []
    let frameId
    let running = true

    const startTime = performance.now()
    const snowCount = 40

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)

      canvas.width = window.innerWidth * dpr
      canvas.height = window.innerHeight * dpr

      canvas.style.width = `${window.innerWidth}px`
      canvas.style.height = `${window.innerHeight}px`

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    function createSnowflake(randomY = true) {
      return {
        x: Math.random() * window.innerWidth,
        y: randomY ? Math.random() * window.innerHeight : -20,
        size: 5 + Math.random() * 10,
        speed: 0.7 + Math.random() * 2,
        wind: (Math.random() - 0.5) * 1.2,
        opacity: 0.5 + Math.random() * 0.5,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.025,
        swing: Math.random() * Math.PI * 2,
        swingSpeed: 0.01 + Math.random() * 0.02
      }
    }

    function initializeSnow() {
      snowflakes = []

      for (let i = 0; i < snowCount; i++) {
        snowflakes.push(createSnowflake())
      }
    }

    // Draw realistic six-armed snowflake
    function drawSnowflake(snow) {
      ctx.save()

      ctx.translate(snow.x, snow.y)
      ctx.rotate(snow.rotation)

      ctx.globalAlpha = snow.opacity
      ctx.strokeStyle = '#FFFFFF'
      ctx.lineWidth = 1.3
      ctx.lineCap = 'round'
      ctx.lineJoin = 'round'

      const size = snow.size

      // Six main branches
      for (let i = 0; i < 6; i++) {
        const angle = (Math.PI * 2 * i) / 6

        const x = Math.cos(angle) * size
        const y = Math.sin(angle) * size

        ctx.beginPath()
        ctx.moveTo(0, 0)
        ctx.lineTo(x, y)
        ctx.stroke()

        // Small branches on both sides
        const branchStart = size * 0.48
        const branchLength = size * 0.32

        for (const direction of [-1, 1]) {
          const bx = Math.cos(angle) * branchStart
          const by = Math.sin(angle) * branchStart

          const branchAngle = angle + direction * Math.PI / 3

          ctx.beginPath()
          ctx.moveTo(bx, by)
          ctx.lineTo(
            bx + Math.cos(branchAngle) * branchLength,
            by + Math.sin(branchAngle) * branchLength
          )
          ctx.stroke()
        }
      }

      // Small center
      ctx.beginPath()
      ctx.arc(0, 0, 1, 0, Math.PI * 2)
      ctx.fillStyle = '#FFFFFF'
      ctx.fill()

      ctx.restore()
    }

    function animate(now) {
      if (!running) return

      ctx.clearRect(
        0,
        0,
        window.innerWidth,
        window.innerHeight
      )

      snowflakes.forEach(snow => {
        snow.swing += snow.swingSpeed

        snow.x += snow.wind + Math.sin(snow.swing) * 0.6
        snow.y += snow.speed

        snow.rotation += snow.rotationSpeed

        if (snow.y > window.innerHeight + 20) {
          Object.assign(snow, createSnowflake(false))
        }

        if (snow.x > window.innerWidth + 20) {
          snow.x = -20
        }

        if (snow.x < -20) {
          snow.x = window.innerWidth + 20
        }

        drawSnowflake(snow)
      })

      if (now - startTime >= duration) {
        running = false
        window.removeEventListener('resize', resize)
        return
      }

      frameId = requestAnimationFrame(animate)
    }

    resize()
    initializeSnow()

    window.addEventListener('resize', resize)

    frameId = requestAnimationFrame(animate)

    return () => {
      running = false
      cancelAnimationFrame(frameId)
      window.removeEventListener('resize', resize)
    }
  }, [duration])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 9999
      }}
    />
  )
}
