import { Children, useEffect, useRef, useState } from 'react'
import type { CSSProperties, KeyboardEvent, PointerEvent, ReactNode } from 'react'
import {
  ChevronLeftIcon,
  ChevronRightIcon,
} from '@heroicons/react/24/outline'

type Props = {
  children: ReactNode
  label: string
  className?: string
}

type Axis = 'x' | 'y'

type DragPoint = {
  x: number
  y: number
  axis: Axis | null
}

const SWIPE_DURATION = 360
const VISIBLE_CARDS = 3
const DRAG_START_DISTANCE = 8
const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)'
const VIEW_THRESHOLD = 0.35

export default function SwipeSlider({ children, label, className = '' }: Props) {
  const slides = Children.toArray(children)
  const [activeIndex, setActiveIndex] = useState(0)
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 })
  const [isDragging, setIsDragging] = useState(false)
  const [isAnimating, setIsAnimating] = useState(false)
  const [isInView, setIsInView] = useState(false)
  const [exitDirection, setExitDirection] = useState<-1 | 0 | 1>(0)
  const [exitAxis, setExitAxis] = useState<Axis>('x')
  const sliderRef = useRef<HTMLElement | null>(null)
  const dragStart = useRef<DragPoint | null>(null)
  const transitionTimeout = useRef<ReturnType<typeof setTimeout> | null>(null)
  const isTransitioning = useRef(false)

  useEffect(() => {
    const slider = sliderRef.current
    if (
      !slider
      || slides.length === 0
      || !('IntersectionObserver' in window)
    ) return

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        setIsInView(entry.isIntersecting && entry.intersectionRatio >= VIEW_THRESHOLD)
      })
    }, { threshold: VIEW_THRESHOLD })

    observer.observe(slider)
    return () => observer.disconnect()
  }, [slides.length])

  const move = (direction: -1 | 1, axis: Axis = 'x', targetIndex?: number) => {
    if (slides.length < 2 || isTransitioning.current) return

    if (window.matchMedia(REDUCED_MOTION_QUERY).matches) {
      setActiveIndex((index) => targetIndex ?? (index + direction + slides.length) % slides.length)
      setIsDragging(false)
      setDragOffset({ x: 0, y: 0 })
      return
    }

    isTransitioning.current = true
    setIsAnimating(true)
    setIsDragging(false)
    setDragOffset({ x: 0, y: 0 })
    setExitDirection(direction)
    setExitAxis(axis)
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

  const handlePointerDown = (event: PointerEvent<HTMLElement>) => {
    if (slides.length < 2 || isTransitioning.current || event.button > 0) return
    if (event.target instanceof Element && event.target.closest('button, a, input, textarea, select')) return

    dragStart.current = {
      x: event.clientX,
      y: event.clientY,
      axis: null,
    }
    event.currentTarget.setPointerCapture(event.pointerId)
    setIsDragging(true)
  }

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    const start = dragStart.current
    if (!start) return

    const deltaX = event.clientX - start.x
    const deltaY = event.clientY - start.y
    if (!start.axis) {
      if (Math.max(Math.abs(deltaX), Math.abs(deltaY)) < DRAG_START_DISTANCE) return
      start.axis = Math.abs(deltaX) > Math.abs(deltaY) ? 'x' : 'y'
    }

    setDragOffset({
      x: start.axis === 'x' ? deltaX : 0,
      y: start.axis === 'y' ? deltaY : 0,
    })
  }

  const finishPointer = (event: PointerEvent<HTMLElement>) => {
    const start = dragStart.current
    if (!start) return

    dragStart.current = null
    setIsDragging(false)
    setDragOffset({ x: 0, y: 0 })

    if (!start.axis) return

    const distance = start.axis === 'x'
      ? event.clientX - start.x
      : event.clientY - start.y
    const dimension = start.axis === 'x'
      ? event.currentTarget.clientWidth
      : event.currentTarget.clientHeight
    const swipeThreshold = Math.max(40, Math.min(72, dimension * 0.14))

    if (Math.abs(distance) >= swipeThreshold) {
      move(distance < 0 ? 1 : -1, start.axis)
    }
  }

  const cancelPointer = () => {
    dragStart.current = null
    setIsDragging(false)
    setDragOffset({ x: 0, y: 0 })
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.target instanceof Element && event.target.closest('a, button, input, textarea, select')) return
    if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      event.preventDefault()
      move(-1)
    } else if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      event.preventDefault()
      move(1)
    }
  }

  const selectSlide = (index: number) => {
    if (index === activeIndex || isTransitioning.current) return
    const forwardDistance = (index - activeIndex + slides.length) % slides.length
    const direction = forwardDistance <= slides.length / 2 ? 1 : -1
    move(direction, 'x', index)
  }

  const activeTransform = exitDirection
    ? exitAxis === 'x'
      ? `translate3d(${exitDirection * 110}%, 0, 0) rotate(${exitDirection * 8}deg)`
      : `translate3d(0, ${exitDirection * 110}%, 0) rotate(${exitDirection * 5}deg)`
    : `translate3d(${dragOffset.x}px, ${dragOffset.y}px, 0) rotate(${(dragOffset.x + dragOffset.y) / 36}deg)`

  if (slides.length === 0) return null

  return (
    <section
      ref={sliderRef}
      className={`swipe-slider${isDragging ? ' is-dragging' : ''} ${className}`}
      data-idle={slides.length > 1 && !isDragging && !isAnimating}
      data-multiple={slides.length > 1}
      data-in-view={isInView}
      role="region"
      aria-label={label}
      aria-roledescription="carousel"
    >
      <div
        className="swipe-slider__stack"
        style={{
          '--swipe-tilt': `${3 / slides.length}deg`,
          '--swipe-layers': Math.max(1, Math.min(slides.length, VISIBLE_CARDS) - 1),
        } as CSSProperties}
        onKeyDown={handleKeyDown}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishPointer}
        onPointerCancel={cancelPointer}
        onLostPointerCapture={cancelPointer}
        role="group"
        tabIndex={slides.length > 1 ? 0 : undefined}
        aria-label="Use arrow keys or swipe the cards to explore"
      >
        {slides.map((slide, index) => {
          const depth = (index - activeIndex + slides.length) % slides.length
          const isActive = depth === 0
          const isVisible = depth < VISIBLE_CARDS
          const transform = isActive
            ? activeTransform
            : 'translate3d(0, 0, 0)'

          return (
            <div
              key={index}
              className="swipe-slider__slide"
              data-depth={depth}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${slides.length}`}
              aria-hidden={!isActive}
              inert={!isActive}
              style={{
                zIndex: slides.length - depth,
                opacity: isVisible ? 1 : 0,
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
          <div className="swipe-slider__pagination" role="group" aria-label="Choose a card">
            {slides.map((slide, index) => (
              <button
                key={index}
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
