import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import useDialogBehavior from '../../hooks/useDialogBehavior'
import { optimizeImage } from '../../utils/imageUrl'

// Renders one large Gallery photo with its own loading and fallback states.
function GalleryLightboxPhoto({ image, reduceMotion, onLoaded }) {
  const [loaded, setLoaded] = useState(false)
  const [useOriginal, setUseOriginal] = useState(false)
  const [failed, setFailed] = useState(false)
  const src = useOriginal ? image.image_url : optimizeImage(image.image_url, { width: 1600, crop: 'limit' })

  function handleLoad() {
    setLoaded(true)
    onLoaded(image.id)
  }

  function handleError() {
    if (!useOriginal) setUseOriginal(true)
    else setFailed(true)
  }

  return (
    <motion.div
      className="gallery-lightbox__photo-frame"
      initial={reduceMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.15 }}
    >
      {!loaded && !failed && <span className="gallery-lightbox__placeholder" aria-hidden="true" />}
      {failed ? (
        <p className="gallery-lightbox__failure">This photo could not be loaded.</p>
      ) : (
        <img
          src={src}
          alt={image.alt_text || image.title}
          onLoad={handleLoad}
          onError={handleError}
        />
      )}
    </motion.div>
  )
}

// Shows a focus-trapped Gallery viewer with adjacent-photo, keyboard, and touch navigation.
function GalleryLightbox({ images, activeIndex, onChange, onClose, hasMore, loadMore, loadingMore, moreError, total, openerRef }) {
  const dialogRef = useRef(null)
  const closeRef = useRef(null)
  const previousRef = useRef(null)
  const nextRef = useRef(null)
  const pendingNextIndexRef = useRef(null)
  const lastFocusedNavigationRef = useRef(null)
  const touchStartRef = useRef(null)
  const [loadedPhotoId, setLoadedPhotoId] = useState(null)
  const [showMoreError, setShowMoreError] = useState(false)
  const reduceMotion = useReducedMotion()
  const safeIndex = images.length > 0 ? Math.max(0, Math.min(activeIndex, images.length - 1)) : null
  const image = safeIndex === null ? null : images[safeIndex]
  const showNavigation = images.length > 1 || hasMore
  const previousDisabled = safeIndex === 0
  const nextDisabled = loadingMore || (safeIndex === images.length - 1 && !hasMore)

  const close = useCallback(() => onClose(), [onClose])
  useDialogBehavior(dialogRef, openerRef, close)

  const date = image?.date_taken
    ? new Date(`${image.date_taken}T00:00:00`).toLocaleDateString('en-GB', {
        day: 'numeric', month: 'long', year: 'numeric',
      })
    : ''

  const handleLoaded = useCallback((photoId) => setLoadedPhotoId(photoId), [])

  const showPrevious = useCallback(() => {
    if (safeIndex > 0) onChange(safeIndex - 1)
  }, [onChange, safeIndex])

  const showNext = useCallback(() => {
    if (safeIndex === null) return
    if (safeIndex < images.length - 1) {
      onChange(safeIndex + 1)
    } else if (hasMore && !loadingMore && pendingNextIndexRef.current === null) {
      pendingNextIndexRef.current = images.length
      loadMore()
    }
  }, [hasMore, images.length, loadMore, loadingMore, onChange, safeIndex])

  useEffect(() => {
    if (pendingNextIndexRef.current === null) return
    if (images.length > pendingNextIndexRef.current) {
      const nextIndex = pendingNextIndexRef.current
      pendingNextIndexRef.current = null
      onChange(nextIndex)
    } else if (moreError || (!loadingMore && !hasMore)) {
      pendingNextIndexRef.current = null
    }
  }, [hasMore, images.length, loadingMore, moreError, onChange])

  useEffect(() => {
    if (!moreError) {
      setShowMoreError(false)
      return undefined
    }
    setShowMoreError(true)
    const timer = window.setTimeout(() => setShowMoreError(false), 4000)
    return () => window.clearTimeout(timer)
  }, [moreError])

  useEffect(() => {
    if (loadedPhotoId !== image?.id || safeIndex === null) return
    for (const neighborIndex of [safeIndex - 1, safeIndex + 1]) {
      const neighbor = images[neighborIndex]
      if (!neighbor?.image_url) continue
      const preload = new Image()
      preload.src = optimizeImage(neighbor.image_url, { width: 1600, crop: 'limit' })
    }
  }, [image?.id, images, loadedPhotoId, safeIndex])

  useEffect(() => {
    if (safeIndex === null || !image) return
    const tile = Array.from(document.querySelectorAll('[data-photo-id]'))
      .find((element) => element.getAttribute('data-photo-id') === String(image.id))
    if (tile) openerRef.current = tile
  }, [image?.id, openerRef, safeIndex])

  useEffect(() => {
    const active = document.activeElement
    const previousLostFocus = active === document.body && lastFocusedNavigationRef.current === 'previous'
    const nextLostFocus = active === document.body && lastFocusedNavigationRef.current === 'next'
    if (previousDisabled && (active === previousRef.current || previousLostFocus)) closeRef.current?.focus()
    if (nextDisabled && (active === nextRef.current || nextLostFocus)) closeRef.current?.focus()
  }, [nextDisabled, previousDisabled])

  function handleKeyDown(event) {
    if (event.altKey || event.ctrlKey || event.metaKey) return
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      showPrevious()
    } else if (event.key === 'ArrowRight') {
      event.preventDefault()
      showNext()
    }
  }

  function handleTouchStart(event) {
    touchStartRef.current = event.touches.length === 1
      ? { x: event.touches[0].clientX, y: event.touches[0].clientY }
      : null
  }

  function handleTouchMove(event) {
    if (event.touches.length !== 1) touchStartRef.current = null
  }

  function handleTouchEnd(event) {
    const start = touchStartRef.current
    touchStartRef.current = null
    const touch = event.changedTouches[0]
    if (!start || !touch) return
    const deltaX = touch.clientX - start.x
    const deltaY = touch.clientY - start.y
    if (Math.abs(deltaX) <= 50 || Math.abs(deltaX) <= Math.abs(deltaY)) return
    if (deltaX < 0) showNext()
    else showPrevious()
  }

  if (!image) return null

  return (
    <div
      className={`gallery-lightbox${reduceMotion ? ' gallery-lightbox--reduced-motion' : ''}`}
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label="Photo viewer"
      tabIndex={-1}
      onClick={(event) => event.target === dialogRef.current && onClose()}
      onKeyDown={handleKeyDown}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      <button
        ref={closeRef}
        className="gallery-lightbox__close"
        type="button"
        aria-label="Close"
        onFocus={() => { lastFocusedNavigationRef.current = null }}
        onClick={onClose}
      >
        <X size={24} aria-hidden="true" />
      </button>
      <div className="gallery-lightbox__content">
        <div className="gallery-lightbox__image-wrap">
          <AnimatePresence initial={false} mode="sync">
            <GalleryLightboxPhoto key={image.id} image={image} reduceMotion={reduceMotion} onLoaded={handleLoaded} />
          </AnimatePresence>
        </div>
        <div className="gallery-lightbox__caption" aria-live="polite">
          <p>{image.title}</p>
          {date && <time dateTime={image.date_taken}>{date}</time>}
          {showMoreError && <span className="gallery-lightbox__more-error">Could not load more photos.</span>}
          {showNavigation && (
            <div className="gallery-lightbox__controls">
              <button
                ref={previousRef}
                className="gallery-lightbox__nav-button gallery-lightbox__previous"
                type="button"
                aria-label="Previous photo"
                disabled={previousDisabled}
                onFocus={() => { lastFocusedNavigationRef.current = 'previous' }}
                onClick={showPrevious}
              ><ChevronLeft size={22} aria-hidden="true" /></button>
              <span className="gallery-lightbox__counter">{safeIndex + 1} / {total}</span>
              <button
                ref={nextRef}
                className="gallery-lightbox__nav-button gallery-lightbox__next"
                type="button"
                aria-label="Next photo"
                aria-busy={loadingMore ? 'true' : undefined}
                disabled={nextDisabled}
                onFocus={() => { lastFocusedNavigationRef.current = 'next' }}
                onClick={showNext}
              ><ChevronRight size={22} aria-hidden="true" /></button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default GalleryLightbox
