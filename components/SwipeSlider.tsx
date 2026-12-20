import { Children, useEffect, useRef, useState } from 'react'
import type { KeyboardEvent, PointerEvent, ReactNode } from 'react'
import {
  ChevronLeftIcon,
  ChevronRightIcon,
} from '@heroicons/react/24/outline'

type Props = {
  children: ReactNode
  label: string
  className?: string
}

const SWIPE_DURATION = 280
const VISIBLE_CARDS = 3

export default function SwipeSlider({ children, label, className = '' }: Props) {
  const slides = Children.toArray(children)
  const [activeIndex, setActiveIndex] = useState(0)
  const [dragOffset, setDragOffset] = useState(0)
  const [isDragging, setIsDragging] = useState(false)
  const [isAnimating, setIsAnimating] = useState(false)
  const [exitDirection, setExitDirection] = useState<-1 | 0 | 1>(0)
  const pointerStartX = useRef<number | null>(null)
  const transitionTimeout = useRef<ReturnType<typeof setTimeout> | null>(null)
  const isTransitioning = useRef(false)

  const move = (direction: -1 | 1, targetIndex?: number) => {
    if (slides.length < 2 || isTransitioning.current) return

    isTransitioning.current = true
    setIsAnimating(true)
    setIsDragging(false)
    setDragOffset(0)
    setExitDirection(direction)
    transitionTimeout.current = setTimeout(() => {
      setActiveIndex((index) => targetIndex ?? (index + direction + slides.length) % slides.length)
      setExitDirection(0)
      setIsAnimating(false)
      isTransitioning.current = false
    }, SWIPE_DURATION)
  }

  useEffect(() => () => {
    if (transitionTimeout.current) clearTimeout(transitionTimeout.current)
  }, [])

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (slides.length < 2 || isTransitioning.current || event.button > 0) return

    pointerStartX.current = event.clientX
    event.currentTarget.setPointerCapture(event.pointerId)
    setIsDragging(true)
  }

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (pointerStartX.current === null) return
    setDragOffset(event.clientX - pointerStartX.current)
  }

  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (pointerStartX.current === null) return

    const distance = event.clientX - pointerStartX.current
    pointerStartX.current = null
    setIsDragging(false)
    setDragOffset(0)

    const swipeThreshold = Math.max(48, event.currentTarget.clientWidth * 0.16)
    if (Math.abs(distance) >= swipeThreshold) {
      move(distance < 0 ? 1 : -1)
    }
  }

  const handlePointerCancel = () => {
    pointerStartX.current = null
    setIsDragging(false)
    setDragOffset(0)
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      move(-1)
    } else if (event.key === 'ArrowRight') {
      event.preventDefault()
      move(1)
    }
  }

  const selectSlide = (index: number) => {
    if (index === activeIndex || isTransitioning.current) return
    const forwardDistance = (index - activeIndex + slides.length) % slides.length
    const direction = forwardDistance <= slides.length / 2 ? 1 : -1
    move(direction, index)
  }

  const activeTransform = exitDirection
    ? `translate3d(${exitDirection * 115}%, 0, 0) rotate(${exitDirection * 9}deg)`
    : `translate3d(${dragOffset}px, 0, 0) rotate(${dragOffset / 28}deg)`

  if (slides.length === 0) return null

  return (
    <section
      className={`swipe-slider ${className}`}
      role="region"
      aria-label={label}
      aria-roledescription="carousel"
    >
      <div
        className={`swipe-slider__stack${isDragging ? ' is-dragging' : ''}`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
        onKeyDown={handleKeyDown}
        role="group"
        tabIndex={slides.length > 1 ? 0 : undefined}
        aria-label="Use left and right arrow keys to change cards"
      >
        {slides.map((slide, index) => {
          const depth = (index - activeIndex + slides.length) % slides.length
          const isActive = depth === 0
          const isVisible = depth < VISIBLE_CARDS
          const scale = 1 - depth * 0.035
          const transform = isActive
            ? activeTransform
            : `translate3d(0, ${depth * 9}px, 0) rotate(${depth * 2.2}deg) scale(${scale})`

          return (
            <div
              key={slide.toString() + index}
              className="swipe-slider__slide"
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${slides.length}`}
              aria-hidden={!isActive}
              inert={!isActive}
              style={{
                position: isActive ? 'relative' : 'absolute',
                inset: isActive ? undefined : 0,
                zIndex: slides.length - depth,
                opacity: isActive ? 1 : depth === 1 ? 0.68 : 0.36,
                visibility: isVisible ? 'visible' : 'hidden',
                pointerEvents: isActive ? 'auto' : 'none',
                transform,
              }}
            >
              {slide}
            </div>
          )
        })}
      </div>

      {slides.length > 1 && (
        <div className="swipe-slider__controls">
          <button
            type="button"
            className="swipe-slider__arrow"
            onClick={() => move(-1)}
            aria-label={`Previous ${label.toLowerCase()}`}
            disabled={isAnimating}
          >
            <ChevronLeftIcon className="h-5 w-5" aria-hidden="true" />
          </button>
          <div className="swipe-slider__pagination" aria-label="Choose a card">
            {slides.map((slide, index) => (
              <button
                key={slide.toString() + index}
                type="button"
                className={`swipe-slider__dot${index === activeIndex ? ' is-active' : ''}`}
                onClick={() => selectSlide(index)}
                aria-label={`Show card ${index + 1} of ${slides.length}`}
                aria-current={index === activeIndex ? 'true' : undefined}
                disabled={isAnimating}
              />
            ))}
          </div>
          <span className="swipe-slider__status" aria-live="polite" aria-atomic="true">
            {activeIndex + 1} / {slides.length}
          </span>
          <button
            type="button"
            className="swipe-slider__arrow"
            onClick={() => move(1)}
            aria-label={`Next ${label.toLowerCase()}`}
            disabled={isAnimating}
          >
            <ChevronRightIcon className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      )}
    </section>
  )
}