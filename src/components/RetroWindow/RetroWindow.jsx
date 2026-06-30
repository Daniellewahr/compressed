import "./RetroWindow.css";

export default function RetroWindow({ title, children, accent = "pink", compact = false }) {
  return (
    <section className={`retro-window retro-window--${accent} ${compact ? "retro-window--compact" : ""}`}>
      <div className="retro-window-top">
        <div className="retro-dots">
          <span></span><span></span><span></span>
        </div>
        <strong>{title}</strong>
      </div>
      <div className="retro-window-body">{children}</div>
    </section>
  );
}
