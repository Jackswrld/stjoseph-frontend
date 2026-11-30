// Builds responsive Cloudinary URLs and otherwise preserves the original URL.
export function optimizeImage(url, { width, height, crop } = {}) {
  if (!url) return url

  let parsed
  try {
    parsed = new URL(url)
  } catch {
    return url
  }

  if (parsed.hostname !== 'res.cloudinary.com') return url
  const uploadMarker = '/image/upload/'
  const markerIndex = parsed.pathname.indexOf(uploadMarker)
  if (markerIndex < 0) return url

  const afterUpload = parsed.pathname.slice(markerIndex + uploadMarker.length)
  const firstSegment = afterUpload.split('/')[0]
  const isTransformation = /^(?:[a-z]_[^/,]+)(?:,[a-z]_[^/,]+)*$/i.test(firstSegment)
  if (isTransformation) return url

  const transformations = ['f_auto', 'q_auto']
  if (width) transformations.push(`w_${width}`)
  if (height) transformations.push(`h_${height}`)
  if (crop) transformations.push(`c_${crop}`)
  if (crop) transformations.push('g_auto')

  parsed.pathname = `${parsed.pathname.slice(0, markerIndex + uploadMarker.length)}${transformations.join(',')}/${afterUpload}`
  return parsed.toString()
}

// Produces Cloudinary srcSet candidates; components should fall back to the original URL once onError, guarded against loops.
export function buildSrcSet(url, widths, options = {}) {
  return widths
    .map((width) => `${optimizeImage(url, { ...options, width })} ${width}w`)
    .join(', ')
}
