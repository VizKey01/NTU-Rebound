export function StoryCard({ icon: Icon, title, copy }) {
  return (
    <article className="card">
      <div className="card-icon">
        <Icon size={20} />
      </div>
      <div>
        <h3>{title}</h3>
        <p>{copy}</p>
      </div>
    </article>
  );
}
