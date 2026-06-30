import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import PostCard from "./components/PostCard/PostCard";
import Terminal from "./components/Terminal/Terminal";
import Pip from "./components/Pip/Pip";
import Sparkles from "./components/Sparkles/Sparkles";
import RetroWindow from "./components/RetroWindow/RetroWindow";
import "./App.css";

export default function App() {
  const posts = [
    {
      tag: "ai systems",
      title: "Making agent workflows less magical and more observable",
      excerpt:
        "Notes on traces, evals, feedback loops, and building tools that people can trust.",
    },
    {
      tag: "developer tools",
      title: "Turning AI capabilities into installable plugins",
      excerpt:
        "How standards, versioning, validation, and governance make internal AI actually usable.",
    },
    {
      tag: "dev log",
      title: "Building Pip, the blog duck tamagotchi",
      excerpt:
        "A tiny site pet powered by page views, published posts, drafts, bugs, and snacks.",
    },
  ];

  return (
    <>
      <Sparkles />
      <Navbar />

      <main>
        <Hero />

        <section className="home-grid" id="about">
          <RetroWindow title="about.txt">
            <p>
              Hi, I’m Danielle — I build applied AI tools, backend systems,
              workflows, dashboards, and tiny automations with personality.
            </p>
            <p>
              This blog is my retro desktop for projects, notes, experiments,
              and things I’m learning in public.
            </p>
          </RetroWindow>

          <RetroWindow title="currently-building.exe" accent="blue">
            <ul className="pixel-list">
              <li>AI developer tooling</li>
              <li>personal dashboards</li>
              <li>agent workflows</li>
              <li>Pip’s tiny digital life</li>
            </ul>
          </RetroWindow>
        </section>

        <section className="section" id="blog">
          <div className="section-heading">
            <p className="eyebrow">latest dispatches</p>
            <h2>Blog</h2>
          </div>

          <div className="post-grid">
            {posts.map((post) => (
              <PostCard key={post.title} {...post} />
            ))}
          </div>
        </section>

        <section className="section lab-section" id="projects">
          <div>
            <p className="eyebrow">tiny-but-useful</p>
            <h2>Projects</h2>
            <p>
              A little lab of CLIs, dashboards, AI workflows, and experiments.
              Each project should feel like a tiny application window.
            </p>
          </div>

          <div className="project-stack">
            <RetroWindow title="rbc-agentkit" compact>
              AI skills registry + CLI
            </RetroWindow>
            <RetroWindow title="procure-bot" compact accent="orange">
              n8n procurement intake assistant
            </RetroWindow>
            <RetroWindow title="fitness-os" compact accent="blue">
              Strava x Hevy training dashboard
            </RetroWindow>
          </div>
        </section>

        <section className="section terminal-section" id="terminal">
          <div>
            <p className="eyebrow">desktop mode</p>
            <h2>Tiny Terminal</h2>
            <p>
              Try commands like <code>help</code>, <code>about</code>,{" "}
              <code>projects</code>, <code>blog</code>, <code>pip</code>, or{" "}
              <code>clear</code>.
            </p>
          </div>
          <Terminal />
        </section>
        <div className="pixel-floor" />
      </main>
    </>
  );
}
