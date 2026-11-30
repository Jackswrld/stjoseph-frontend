import { useEffect, useState } from 'react'
import { buildSrcSet, optimizeImage } from '../../utils/imageUrl'

// Shows a selectable, square gallery image with a caption and one original-URL fallback.
function GalleryTile({ image, index, onOpen }) {
  const [useOriginal, setUseOriginal] = useState(false)
  const [imageFailed, setImageFailed] = useState(false)
  const src = useOriginal
    ? image.image_url
    : optimizeImage(image.image_url, { width: 600, height: 600, crop: 'fill' })
  const srcSet = useOriginal ? undefined : buildSrcSet(image.image_url, [400, 800], { height: 600, crop: 'fill' })

  useEffect(() => {
    setUseOriginal(false)
    setImageFailed(false)
  }, [image.id, image.image_url])

  function handleImageError() {
    if (!useOriginal) setUseOriginal(true)
    else setImageFailed(true)
  }

  return (
    <button
      className="gallery-tile"
      data-photo-id={image.id}
      type="button"
      aria-label={`View photo: ${image.title}`}
      onClick={(event) => onOpen(index, event.currentTarget)}
    >
      {!imageFailed ? (
        <img
          src={src}
          srcSet={srcSet}
          sizes="(min-width:1024px) 25vw, (min-width:768px) 33vw, 50vw"
          alt={image.alt_text || image.title}
          loading="lazy"
          decoding="async"
          onError={handleImageError}
        />
      ) : <span className="gallery-tile__image-failure" aria-hidden="true" />}
      <span className="gallery-caption">{image.title}</span>
    </button>
  )
}

export default GalleryTile
