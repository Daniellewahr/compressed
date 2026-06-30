export const commands = {
  help: {
    text: "try: about, projects, blog, skills, pip, whoami, clear"
  },
  about: {
    text: "Danielle builds applied AI tools, backend systems, developer workflows, and charming little interfaces."
  },
  skills: {
    text: "Python, C#, Java, React, Go, SQL, AI workflows, backend systems, dashboards, developer tooling."
  },
  whoami: {
    text: "visitor@danielle.dev — official Pip observer."
  },
  pip: {
    text: "Pip is currently waddling, debugging crumbs, and monitoring the blog."
  },
  blog: {
    action: () => document.querySelector("#blog")?.scrollIntoView(),
    text: "opening blog..."
  },
  projects: {
    action: () => document.querySelector("#projects")?.scrollIntoView(),
    text: "opening projects..."
  }
};
