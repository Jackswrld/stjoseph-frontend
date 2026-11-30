// Renders the All Photos filter and API-backed gallery category buttons.
function GalleryFilters({ categories, categoryStatus, selectedCategory, onSelect }) {
  const availableCategories = categoryStatus === 'success' ? categories : []

  return (
    <div className="gallery-filters" role="group" aria-label="Filter photos by category">
      <button
        className={`gallery-filters__button${selectedCategory ? '' : ' gallery-filters__button--active'}`}
        type="button"
        aria-pressed={selectedCategory === ''}
        onClick={() => onSelect('')}
      >All</button>
      {availableCategories.map((item) => (
        <button
          className={`gallery-filters__button${selectedCategory === item.slug ? ' gallery-filters__button--active' : ''}`}
          key={item.id}
          type="button"
          aria-pressed={selectedCategory === item.slug}
          onClick={() => onSelect(item.slug)}
        >{item.name}</button>
      ))}
    </div>
  )
}

export default GalleryFilters
