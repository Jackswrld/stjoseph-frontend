export const LIVE_PATHS = ['/', '/about', '/liturgy', '/sacraments', '/get-involved', '/payment', '/gallery', '/contact']

// Checks whether a route or its base route is available in the site.
export function isLive(path) {
  return LIVE_PATHS.includes(path.split(/[?#]/, 1)[0])
}

// Checks whether a route is live or has been exposed for design review.
export function isPathVisible(path) {
  return import.meta.env.VITE_SHOW_ALL_NAV === 'true' || isLive(path)
}

export const NAV_ITEMS = [
  { key: 'home', label: 'Home', path: '/' },
  { key: 'about', label: 'Our Parish', path: '/about', children: [
    { label: 'Parish History', path: '/about' },
    { label: 'Mission & Vision', path: '/about#mission-vision' },
    { label: 'Clergy Profile', path: '/about#clergy' },
    { label: 'Church Officials', path: '/about#officials' },
  ] },
  { key: 'liturgy', label: 'Liturgy', path: '/liturgy', children: [
    { label: 'Mass Times & Daily Readings', path: '/liturgy#mass' },
    { label: 'First Friday Adoration', path: '/liturgy#adoration' },
    { label: 'Catholic Prayers', path: '/liturgy#prayers' },
    { label: 'Homilies', path: '/liturgy#homilies' },
  ] },
  { key: 'sacraments', label: 'Sacraments', path: '/sacraments', children: [
    { label: 'Baptism', path: '/sacraments#baptism' },
    { label: 'Holy Eucharist', path: '/sacraments#eucharist' },
    { label: 'Confirmation', path: '/sacraments#confirmation' },
    { label: 'Reconciliation', path: '/sacraments#reconciliation' },
    { label: 'Anointing of the Sick', path: '/sacraments#anointing' },
    { label: 'Holy Orders', path: '/sacraments#holy-orders' },
    { label: 'Matrimony', path: '/sacraments#matrimony' },
  ] },
  { key: 'involved', label: 'Get Involved', path: '/get-involved', children: [
    { label: 'Societies & Organisations', path: '/get-involved#societies' },
    { label: 'Harvest Activity', path: '/get-involved#harvest' },
    { label: 'Parish Program', path: '/get-involved#program' },
    { label: 'Events', path: '/get-involved#events' },
  ] },
  { key: 'payment', label: 'Payment', path: '/payment', children: [
    { label: 'Bank Transfer', path: '/payment#bank' },
    { label: 'Cash Offering', path: '/payment#cash' },
  ] },
  { key: 'gallery', label: 'Gallery', path: '/gallery', dynamicChildren: 'gallery-categories', children: [
    { label: 'All Photos', path: '/gallery' },
  ] },
  { key: 'contact', label: 'Contact', path: '/contact' },
]

// Returns menu items that are live, or the full list during design review.
export function getVisibleNav({ galleryCategories = [] } = {}) {
  return NAV_ITEMS.reduce((visible, item) => {
    const sourceChildren = item.dynamicChildren === 'gallery-categories'
      ? [
          { label: 'All Photos', path: '/gallery' },
          ...galleryCategories.map((category) => ({
            label: category.name,
            path: `/gallery?category=${encodeURIComponent(category.slug)}`,
          })),
        ]
      : item.children ?? []
    const children = sourceChildren.filter((child) => isPathVisible(child.path))
    const navigates = isPathVisible(item.path)
    if (!navigates && children.length === 0) return visible
    visible.push({
      ...item,
      ...(item.children ? { children } : {}),
      navigates,
    })
    return visible
  }, [])
}

// Matches Gallery menu children to the active category query on the Gallery route.
export function isGalleryChildCurrent(pathname, search, childPath) {
  if (pathname !== '/gallery') return false
  const selectedCategory = new URLSearchParams(search).get('category') || ''
  const [, childSearch = ''] = childPath.split('?')
  const childCategory = new URLSearchParams(childSearch).get('category') || ''
  return selectedCategory === childCategory
}
