// Displays one API clergy member with an optional portrait and role details.
function ClergyCard({ member }) {
  return (
    <article className="clergy-profile__card">
      <div className="clergy-profile__photo">
        {member.photo ? (
          <img
            src={member.photo}
            loading="lazy"
            alt={member.photo_alt}
          />
        ) : null}
      </div>
      <div className="clergy-profile__info">
        {member.eyebrow ? <span className="eyebrow clergy-profile__role">{member.eyebrow}</span> : null}
        <h4>{member.name}</h4>
        {member.description ? <span className="clergy-profile__description">{member.description}</span> : null}
      </div>
    </article>
  )
}

export default ClergyCard
