import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { getVisibleNav, isGalleryChildCurrent } from '../../data/navigation'
import { useGalleryCategories } from '../../context/GalleryCategoriesContext'

// Provides the right-side responsive navigation drawer and accordion groups.
function MobileDrawer({ open, onClose, burgerRef }) {
  const [openGroup, setOpenGroup] = useState(null)
  const drawerRef = useRef(null)
  const wasOpen = useRef(false)
  const previousOverflow = useRef('')
  const location = useLocation()
  const reduceMotion = useReducedMotion()
  const { categories } = useGalleryCategories()
  const items = getVisibleNav({ galleryCategories: categories })

  useEffect(() => {
    if (open) {
      previousOverflow.current = document.body.style.overflow
      document.body.style.overflow = 'hidden'
      requestAnimationFrame(() => drawerRef.current?.querySelector('a, button')?.focus())
    } else {
      document.body.style.overflow = previousOverflow.current
      if (wasOpen.current) burgerRef.current?.focus()
    }
    wasOpen.current = open
    return () => {
      if (open) document.body.style.overflow = previousOverflow.current
    }
  }, [open, burgerRef])

  useEffect(() => {
    if (open) onClose()
  // Route changes close the drawer after following a link.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname, location.search, location.hash])

  useEffect(() => {
    function onKeyDown(event) {
      if (event.key === 'Escape' && open) onClose()
    }
    function onResize() {
      if (window.innerWidth >= 1300 && open) onClose()
    }
    document.addEventListener('keydown', onKeyDown)
    window.addEventListener('resize', onResize)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('resize', onResize)
    }
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.button
            className="mobile-drawer__backdrop"
            type="button"
            aria-label="Close menu"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.28 }}
          />
          <motion.nav
            className="mobile-drawer"
            id="mobile-navigation"
            ref={drawerRef}
            aria-label="Mobile navigation"
            initial={reduceMotion ? { opacity: 0 } : { x: '100%' }}
            animate={reduceMotion ? { opacity: 1 } : { x: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { x: '100%' }}
            transition={{ duration: reduceMotion ? 0 : 0.28 }}
          >
            {items.map((item) => {
              const hasSubmenu = item.children?.length > 0 && !(item.children.length === 1 && item.children[0].path === item.path)
              return (
              <div className="mobile-drawer__group" key={item.key}>
                <div className="mobile-drawer__row">
                  {item.navigates === false ? (
                    <button
                      className="mobile-drawer__top-link"
                      type="button"
                      onClick={() => item.children?.length && setOpenGroup((current) => current === item.key ? null : item.key)}
                    >{item.label}</button>
                  ) : (
                    <NavLink
                      className="mobile-drawer__top-link"
                      to={item.path}
                      end={item.path === '/'}
                      onClick={onClose}
                    >{item.label}</NavLink>
                  )}
                  {hasSubmenu && (
                    <button
                      className="mobile-drawer__accordion"
                      type="button"
                      aria-expanded={openGroup === item.key}
                      aria-label={`${openGroup === item.key ? 'Close' : 'Open'} ${item.label} submenu`}
                      onClick={() => setOpenGroup((current) => current === item.key ? null : item.key)}
                    ><ChevronDown size={16} /></button>
                  )}
                </div>
                {hasSubmenu && openGroup === item.key && (
                  <div className="mobile-drawer__children">
                    {item.children.map((child) => item.key === 'gallery' ? (
                      <Link
                        key={`${item.key}-${child.path}-${child.label}`}
                        to={child.path}
                        onClick={onClose}
                        className={isGalleryChildCurrent(location.pathname, location.search, child.path) ? 'active' : undefined}
                        aria-current={isGalleryChildCurrent(location.pathname, location.search, child.path) ? 'page' : undefined}
                      >{child.label}</Link>
                    ) : (
                      <NavLink key={`${item.key}-${child.path}-${child.label}`} to={child.path} onClick={onClose}>
                        {child.label}
                      </NavLink>
                    ))}
                  </div>
                )}
              </div>
              )
            })}
          </motion.nav>
        </>
      )}
    </AnimatePresence>
  )
}

export default MobileDrawer
