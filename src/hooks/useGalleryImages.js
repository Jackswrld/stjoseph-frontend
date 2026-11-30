import { useCallback, useEffect, useRef, useState } from 'react'
import { getGalleryImages } from '../services/api'

const emptyResult = {
  category: '',
  images: [],
  count: 0,
  status: 'loading',
  loadingMore: false,
  hasMore: false,
  moreError: false,
}

function uniqueImages(images, existingIds = new Set()) {
  return images.reduce((unique, image) => {
    if (!image.image_url || image.image_url === null || existingIds.has(image.id)) return unique
    existingIds.add(image.id)
    unique.push(image)
    return unique
  }, [])
}

// Loads and paginates gallery images, discarding stale category responses and duplicate IDs.
function useGalleryImages({ category = '' } = {}) {
  const [result, setResult] = useState(emptyResult)
  const [attempt, setAttempt] = useState(0)
  const pageRef = useRef(1)
  const requestVersionRef = useRef(0)
  const moreControllerRef = useRef(null)
  const activeCategoryRef = useRef(category)

  useEffect(() => {
    const controller = new AbortController()
    const requestVersion = ++requestVersionRef.current
    activeCategoryRef.current = category
    moreControllerRef.current?.abort()
    pageRef.current = 1
    // Reset pagination and previous results when the filter changes.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setResult({ ...emptyResult, category, status: 'loading' })

    getGalleryImages({ category, page: 1, signal: controller.signal })
      .then((response) => {
        if (controller.signal.aborted || requestVersion !== requestVersionRef.current) return
        if (!Array.isArray(response?.results)) throw new Error('The gallery photos response was invalid.')
        const images = uniqueImages(response.results)
        pageRef.current = 1
        setResult({
          category,
          images,
          count: Number(response.count) || 0,
          status: 'success',
          loadingMore: false,
          hasMore: response.next !== null,
          moreError: false,
        })
      })
      .catch((error) => {
        if (error.name === 'AbortError' || controller.signal.aborted || requestVersion !== requestVersionRef.current) return
        setResult({ ...emptyResult, category, status: 'error' })
      })

    return () => {
      controller.abort()
      moreControllerRef.current?.abort()
    }
  }, [category, attempt])

  const loadMore = useCallback(async () => {
    if (result.loadingMore || !result.hasMore || result.status !== 'success') return
    const requestedCategory = activeCategoryRef.current
    const requestedVersion = requestVersionRef.current
    const nextPage = pageRef.current + 1
    const controller = new AbortController()
    moreControllerRef.current = controller
    setResult((current) => ({ ...current, loadingMore: true, moreError: false }))

    try {
      const response = await getGalleryImages({ category: requestedCategory, page: nextPage, signal: controller.signal })
      if (controller.signal.aborted || requestedVersion !== requestVersionRef.current) return
      if (!Array.isArray(response?.results)) throw new Error('The gallery photos response was invalid.')
      setResult((current) => {
        const ids = new Set(current.images.map((image) => image.id))
        const nextImages = uniqueImages(response.results, ids)
        return {
          ...current,
          images: [...current.images, ...nextImages],
          count: Number(response.count) || 0,
          hasMore: response.next !== null,
          loadingMore: false,
          moreError: false,
        }
      })
      pageRef.current = nextPage
    } catch (error) {
      if (error.name === 'AbortError' || controller.signal.aborted || requestedVersion !== requestVersionRef.current) return
      setResult((current) => ({ ...current, loadingMore: false, moreError: true }))
    }
  }, [result.hasMore, result.loadingMore, result.status])

  const retry = useCallback(() => {
    setResult({ ...emptyResult, category: activeCategoryRef.current, status: 'loading' })
    setAttempt((current) => current + 1)
  }, [])

  const currentResult = result.category === category
    ? result
    : { ...emptyResult, category, status: 'loading' }

  return { ...currentResult, loadMore, retry }
}

export default useGalleryImages
