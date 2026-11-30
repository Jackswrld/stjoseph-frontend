const API_BASE_URL = import.meta.env.VITE_API_BASE_URL

// Wraps fetch so future API calls handle JSON and errors consistently.
export async function apiFetch(path, options = {}) {
  const { headers = {}, ...requestOptions } = options
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...requestOptions,
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
      ...headers,
    },
  })

  const contentType = response.headers.get('content-type') || ''
  const data = contentType.includes('application/json')
    ? await response.json()
    : await response.text()

  if (!response.ok) {
    const message =
      typeof data === 'object' && data?.detail
        ? data.detail
        : `Request failed with status ${response.status}`
    throw new Error(message)
  }

  return data
}

// Loads gallery categories from the configured API base URL.
export function getGalleryCategories({ signal } = {}) {
  return apiFetch('/gallery/categories/', { signal }).catch((error) => {
    if (error.name === 'AbortError') throw error
    throw new Error(`Unable to load gallery categories: ${error.message}`, { cause: error })
  })
}

// Loads one page of gallery images, optionally filtered by category slug.
export function getGalleryImages({ category, page = 1, signal } = {}) {
  const params = new URLSearchParams({ page: String(page) })
  if (category) params.set('category', category)
  return apiFetch(`/gallery/images/?${params.toString()}`, { signal }).catch((error) => {
    if (error.name === 'AbortError') throw error
    throw new Error(`Unable to load gallery photos: ${error.message}`, { cause: error })
  })
}

// Loads one page of events, optionally filtered by when.
export function getEvents({ page = 1, when, signal } = {}) {
  const params = new URLSearchParams({ page: String(page) })
  if (when) params.set('when', when)
  return apiFetch(`/events/?${params.toString()}`, { signal })
}

// Loads the full details for one event slug.
export function getEventDetail(slug, { signal } = {}) {
  return apiFetch(`/events/${encodeURIComponent(slug)}/`, { signal })
}

// Loads pastoral people from every API page, without following pagination URLs.
export async function getPeople({ group, signal } = {}) {
  const results = []

  for (let page = 1; page <= 10; page += 1) {
    const params = new URLSearchParams({ page: String(page) })
    if (group) params.set('group', group)

    let response
    try {
      response = await apiFetch(`/about/people/?${params.toString()}`, { signal })
    } catch (error) {
      if (error.name === 'AbortError') throw error
      throw new Error(`Unable to load parish people: ${error.message}`, { cause: error })
    }

    if (!response || !Array.isArray(response.results)) {
      throw new Error('Unable to load parish people: the server returned an invalid response.')
    }
    results.push(...response.results)
    if (response.next === null) return results
  }

  throw new Error('Unable to load parish people: the response exceeded the 10-page limit.')
}
