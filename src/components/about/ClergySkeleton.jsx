// Shows four clergy card placeholders while the pastoral API request is pending.
function ClergySkeleton() {
  return (
    <div className="clergy-profile__card clergy-profile__card--skeleton" aria-hidden="true">
      <div className="clergy-profile__photo" />
      <div className="clergy-profile__skeleton-info">
        <span />
        <span />
      </div>
    </div>
  )
}

export default ClergySkeleton
