import { useCallback, useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import PageHeader from '../components/common/PageHeader'
import Reveal from '../components/common/Reveal'
import GalleryFilters from '../components/gallery/GalleryFilters'
import GalleryGrid from '../components/gallery/GalleryGrid'
import GalleryLightbox from '../components/gallery/GalleryLightbox'
import { useGalleryCategories } from '../context/GalleryCategoriesContext'
import useGalleryImages from '../hooks/useGalleryImages'

// Renders the API-driven gallery, URL-backed filters, pagination, and photo viewer.
function Gallery() {
  const [searchParams, setSearchParams] = useSearchParams()
  const { categories, status: categoryStatus } = useGalleryCategories()
  const requestedCategory = searchParams.get('category') || ''
  const selectedCategory = categoryStatus === 'success'
    && requestedCategory
    && !categories.some((category) => category.slug === requestedCategory)
    ? ''
    : requestedCategory
  const gallery = useGalleryImages({ category: selectedCategory })
  const [activeIndex, setActiveIndex] = useState(null)
  const [lightboxCategory, setLightboxCategory] = useState(null)
  const openerRef = useRef(null)
  const previousGalleryRef = useRef({ category: selectedCategory, length: gallery.images.length })

  useEffect(() => {
    if (categoryStatus !== 'success' || !requestedCategory) return
    if (!categories.some((category) => category.slug === requestedCategory)) {
      setSearchParams({}, { replace: true })
    }
  }, [categories, categoryStatus, requestedCategory, setSearchParams])

  useEffect(() => {
    const previous = previousGalleryRef.current
    const categoryChanged = previous.category !== selectedCategory
    const imagesShrank = gallery.images.length < previous.length

    if (categoryChanged || imagesShrank) {
      setActiveIndex(null)
      setLightboxCategory(null)
    }

    previousGalleryRef.current = { category: selectedCategory, length: gallery.images.length }
  }, [gallery.images, gallery.loadingMore, gallery.moreError, gallery.status, selectedCategory])

  const chooseCategory = useCallback((category) => {
    setActiveIndex(null)
    setLightboxCategory(null)
    const next = new URLSearchParams(searchParams)
    if (category) next.set('category', category)
    else next.delete('category')
    setSearchParams(next)
  }, [searchParams, setSearchParams])

  const closeLightbox = useCallback(() => {
    setActiveIndex(null)
    setLightboxCategory(null)
  }, [])
  const openLightbox = useCallback((index, opener) => {
    openerRef.current = opener
    setLightboxCategory(selectedCategory)
    setActiveIndex(index)
  }, [selectedCategory])
  const changePhoto = useCallback((index) => {
    const boundedIndex = Math.max(0, Math.min(index, gallery.images.length - 1))
    setActiveIndex(boundedIndex)
    const nextImage = gallery.images[boundedIndex]
    const tile = nextImage && Array.from(document.querySelectorAll('[data-photo-id]'))
      .find((element) => element.getAttribute('data-photo-id') === String(nextImage.id))
    if (tile) openerRef.current = tile
  }, [gallery.images])

  const safeActiveIndex = activeIndex === null || gallery.images.length === 0
    ? null
    : Math.max(0, Math.min(activeIndex, gallery.images.length - 1))
  const lightboxIsCurrent = lightboxCategory === selectedCategory

  return (
    <section className="page-section--soft gallery-page-new">
      <div className="wrap">
        <Reveal>
          <PageHeader
            eyebrow="Parish Life in Pictures"
            title="Gallery"
            text="Moments from Mass, feasts, and parish life at St Joseph, Gowon Estate."
          />
        </Reveal>
        <GalleryFilters
          categories={categories}
          categoryStatus={categoryStatus}
          selectedCategory={selectedCategory}
          onSelect={chooseCategory}
        />
        <GalleryGrid {...gallery} onOpen={openLightbox} />
      </div>
      {safeActiveIndex !== null && lightboxIsCurrent && (
        <GalleryLightbox
          images={gallery.images}
          activeIndex={safeActiveIndex}
          onChange={changePhoto}
          onClose={closeLightbox}
          hasMore={gallery.hasMore}
          loadMore={gallery.loadMore}
          loadingMore={gallery.loadingMore}
          moreError={gallery.moreError}
          total={gallery.count}
          openerRef={openerRef}
        />
      )}
    </section>
  )
}

export default Gallery
