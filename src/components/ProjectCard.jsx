export default function ProjectCard({ index, project, picked, onPick }) {
  const { title, tone, description, tech, codeUrl, photos, wide } = project
  const photo = photos[picked]

  return (
    <article className={`card ${tone}`} data-p={index}>
      <h3>{title}</h3>
      <p>{description}</p>
      <figure className="gallery">
        <img className={wide ? 'big wide' : 'big'} src={photo.src} alt={photo.alt} width={photo.width ?? 1100} height={photo.height ?? 625} loading="lazy" />
        {photos.length > 1 && (
          <div className="thumbs" role="group" aria-label={`Fotos de ${title}`}>
            {photos.map((item, i) => (
              <button key={item.label} type="button" aria-pressed={i === picked} onClick={() => onPick(index, i)}>
                <img src={item.thumb} alt="" width="160" height="90" loading="lazy" />
                <span>{item.label}</span>
              </button>
            ))}
          </div>
        )}
      </figure>
      <p className="tech">{tech}</p>
      {codeUrl && <a className="btn white" href={codeUrl} target="_blank" rel="noopener noreferrer">Ver código</a>}
    </article>
  )
}
