import { createContext, useContext, useEffect, useState } from 'react'
import { getGalleryCategories } from '../services/api'

const GalleryCategoriesContext = createContext(null)
let categoriesRequest

// Shares one category request between the gallery page and both navigation menus.
export function GalleryCategoriesProvider({ children }) {
  const [categories, setCategories] = useState([])
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    let active = true
    categoriesRequest ??= getGalleryCategories()
      .then((result) => {
        if (!Array.isArray(result)) throw new Error('The gallery categories response was invalid.')
        return result
      })
    categoriesRequest
      .then((result) => {
        if (!active) return
        setCategories(result)
        setStatus('success')
      })
      .catch(() => {
        if (!active) return
        categoriesRequest = null
        setCategories([])
        setStatus('error')
      })

    return () => { active = false }
  }, [])

  return (
    <GalleryCategoriesContext.Provider value={{ categories, status }}>
      {children}
    </GalleryCategoriesContext.Provider>
  )
}

// Reads categories and their loading state from the shared provider.
export function useGalleryCategories() {
  const context = useContext(GalleryCategoriesContext)
  if (!context) throw new Error('useGalleryCategories must be used inside GalleryCategoriesProvider.')
  return context
}
