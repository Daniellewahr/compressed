import RetroWindow from "../RetroWindow/RetroWindow";
import "./Hero.css";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-copy">
        <p className="eyebrow">hot takes • tiny tools • applied AI</p>
        <h1>A retro tech blog with a tiny duck problem.</h1>
        <p>
          I write about AI engineering, developer tools, backend systems,
          experiments, and the strange joy of making useful things cute.
        </p>

        <div className="hero-actions">
          <a className="button button-primary" href="#blog">
            read posts
          </a>
          <a className="button button-secondary" href="#terminal">
            open terminal
          </a>
        </div>
      </div>

      <RetroWindow title="pip-status.app" accent="pink">
        <div className="pip-card">
          <div className="pip-card-duck">
            <div className="pip-sprite" aria-label="Pip the duck" />
          </div>

          <div>
            <strong>Pip is online</strong>
            <p>
              mood: sparkly
              <br />
              snacks: page views
              <br />
              job: bug hunter
            </p>
          </div>
        </div>
      </RetroWindow>
    </section>
  );
}
