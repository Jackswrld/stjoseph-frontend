import { useEffect, useState } from 'react'
import GalleryTile from './GalleryTile'

// Renders loading, error, empty, photo, and pagination states for the Gallery page.
function GalleryGrid({ images, status, retry, hasMore, loadMore, loadingMore, moreError, onOpen }) {
  const [loadingLong, setLoadingLong] = useState(false)

  useEffect(() => {
    if (status !== 'loading') {
      setLoadingLong(false)
      return undefined
    }
    const timer = window.setTimeout(() => setLoadingLong(true), 6000)
    return () => window.clearTimeout(timer)
  }, [status])

  if (status === 'loading') {
    return (
      <>
        <div className="gallery-grid" aria-label="Loading photos" aria-busy="true">
          {Array.from({ length: 8 }, (_, index) => <div className="gallery-grid__skeleton" key={index} aria-hidden="true" />)}
        </div>
        {loadingLong && <p className="gallery-grid__loading-note">Still loading. The server may be waking up.</p>}
      </>
    )
  }

  if (status === 'error') {
    return (
      <div className="gallery-grid__message" role="alert">
        <p>We couldn't load the photos right now.</p>
        <button className="btn btn--outline" type="button" onClick={retry}>Try again</button>
      </div>
    )
  }

  if (images.length === 0) return <p className="gallery-grid__empty">No photos in this category yet.</p>

  return (
    <>
      <div className="gallery-grid" aria-label="Parish photos">
        {images.map((image, index) => <GalleryTile key={image.id} image={image} index={index} onOpen={onOpen} />)}
      </div>
      {moreError && (
        <div className="gallery-grid__more-error" role="alert">
          <p>We couldn't load more photos.</p>
          <button className="btn btn--outline" type="button" onClick={loadMore}>Try again</button>
        </div>
      )}
      {hasMore && !moreError && (
        <button className="btn btn--outline gallery-grid__load-more" type="button" onClick={loadMore} disabled={loadingMore}>
          {loadingMore ? 'Loading...' : 'Load more'}
        </button>
      )}
    </>
  )
}

export default GalleryGrid
