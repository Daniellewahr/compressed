import "./PostCard.css";

export default function PostCard({ tag, title, excerpt }) {
  return (
    <article className="post-card" data-post>
      <div className="post-card-icon">✦</div>
      <p className="post-card-tag">{tag}</p>
      <h3>{title}</h3>
      <p>{excerpt}</p>
      <a href="#terminal">read via terminal →</a>
    </article>
  );
}
