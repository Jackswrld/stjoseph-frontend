import { useEffect, useRef, useState } from 'react'
import { ChevronDown, Menu, X } from 'lucide-react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import SocialLinks from '../common/SocialIcons'
import { getVisibleNav, isGalleryChildCurrent } from '../../data/navigation'
import { useGalleryCategories } from '../../context/GalleryCategoriesContext'
import { churchInfo } from '../../data/mockData'
import MobileDrawer from './MobileDrawer'
import parishLogo from '../../assets/images/logo-parish.jpg'
import smaLogo from '../../assets/images/logo-sma.png'

// Shows parish identity, desktop navigation, social links, and the drawer trigger.
function Navbar() {
  const [openMenu, setOpenMenu] = useState(null)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const headerRef = useRef(null)
  const burgerRef = useRef(null)
  const location = useLocation()
  const { categories } = useGalleryCategories()
  const items = getVisibleNav({ galleryCategories: categories })
  const routeKey = `${location.pathname}${location.search}${location.hash}`
  const activeMenu = openMenu?.route === routeKey ? openMenu.key : null
  const showMenu = (key) => setOpenMenu({ key, route: routeKey })

  useEffect(() => {
    function closeOnOutsideClick(event) {
      if (!event.target.closest('.navbar__item')) setOpenMenu(null)
    }
    function closeOnEscape(event) {
      if (event.key === 'Escape') {
        setOpenMenu(null)
        if (event.target instanceof HTMLElement && event.target.closest('.navbar__item')) event.target.blur()
      }
    }
    document.addEventListener('pointerdown', closeOnOutsideClick)
    document.addEventListener('keydown', closeOnEscape)
    return () => {
      document.removeEventListener('pointerdown', closeOnOutsideClick)
      document.removeEventListener('keydown', closeOnEscape)
    }
  }, [])

  useEffect(() => {
    const header = headerRef.current
    if (!header) return undefined
    const updateHeight = () => document.documentElement.style.setProperty('--navbar-height', `${header.offsetHeight}px`)
    updateHeight()
    const observer = new ResizeObserver(updateHeight)
    observer.observe(header)
    return () => {
      observer.disconnect()
      document.documentElement.style.removeProperty('--navbar-height')
    }
  }, [])

  return (
    <>
      <header className="navbar" ref={headerRef}>
        <div className="navbar__inner wrap">
          <Link className="navbar__brand" to="/" onClick={() => setDrawerOpen(false)}>
            <img src={parishLogo} width="42" height="42" alt="St Joseph Catholic Church logo" />
            <span className="navbar__brand-copy">
              <span className="navbar__name">{churchInfo.name}</span>
              <span className="navbar__tagline">{churchInfo.header_tagline}</span>
            </span>
          </Link>

          <nav className="navbar__nav" aria-label="Main">
            {items.map((item) => {
              const hasSubmenu = item.children?.length > 0 && !(item.children.length === 1 && item.children[0].path === item.path)
              return (
              <div
                className={`navbar__item${activeMenu === item.key ? ' navbar__item--open' : ''}`}
                key={item.key}
                onMouseEnter={() => hasSubmenu && showMenu(item.key)}
                onMouseLeave={(event) => hasSubmenu && !event.currentTarget.contains(document.activeElement) && setOpenMenu(null)}
                onFocus={() => hasSubmenu && showMenu(item.key)}
                onBlur={(event) => hasSubmenu && !event.currentTarget.contains(event.relatedTarget) && setOpenMenu(null)}
              >
                {item.navigates === false ? (
                  <button className="navbar__parent navbar__parent--button" type="button" onClick={() => showMenu(item.key)}>
                    {item.label}
                  </button>
                ) : (
                  <NavLink className="navbar__parent" to={item.path} end={item.path === '/'}>
                    {item.label}
                  </NavLink>
                )}
                {hasSubmenu && (
                  <>
                    {item.navigates !== false && (
                      <button
                        className="navbar__caret"
                        type="button"
                        aria-expanded={activeMenu === item.key}
                        aria-label={`Open ${item.label} menu`}
                        onClick={() => showMenu(item.key)}
                      >
                        <ChevronDown size={12} aria-hidden="true" />
                      </button>
                    )}
                    <div className="navbar__dropdown">
                      {item.children.map((child) => item.key === 'gallery' ? (
                        <Link
                          key={`${item.key}-${child.path}-${child.label}`}
                          to={child.path}
                          className={isGalleryChildCurrent(location.pathname, location.search, child.path) ? 'active' : undefined}
                          aria-current={isGalleryChildCurrent(location.pathname, location.search, child.path) ? 'page' : undefined}
                        >{child.label}</Link>
                      ) : (
                        <NavLink key={`${item.key}-${child.path}-${child.label}`} to={child.path}>
                          {child.label}
                        </NavLink>
                      ))}
                    </div>
                  </>
                )}
              </div>
              )
            })}
          </nav>

          <div className="header-actions">
            <SocialLinks variant="header" links={churchInfo.social_links} />
            <img className="header-actions__sma" src={smaLogo} height="38" alt="Society of African Missions (SMA) logo" />
            <button
              className="navbar__burger"
              ref={burgerRef}
              type="button"
              aria-label={drawerOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={drawerOpen}
              aria-controls="mobile-navigation"
              onClick={() => setDrawerOpen((open) => !open)}
            >
              {drawerOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>
      <MobileDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        burgerRef={burgerRef}
      />
    </>
  )
}

export default Navbar
