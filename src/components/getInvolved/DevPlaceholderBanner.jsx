// Development-only reminder for unfinished society data; it never ships to production.
function DevPlaceholderBanner({ count, total }) {
  if (!import.meta.env.DEV) return null

  return (
    <p className="dev-placeholder-banner" role="status">
      DEV ONLY: {count} of {total} societies still need a meeting time or venue
    </p>
  )
}

export default DevPlaceholderBanner
