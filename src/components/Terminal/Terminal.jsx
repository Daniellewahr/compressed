import { useState } from "react";
import { commands } from "./commands";
import "./Terminal.css";

export default function Terminal() {
  const [history, setHistory] = useState([
    "welcome to danielle.dev ✦",
    "type `help` to explore"
  ]);
  const [input, setInput] = useState("");

  function runCommand(event) {
    event.preventDefault();

    const command = input.trim().toLowerCase();
    if (!command) return;

    if (command === "clear") {
      setHistory([]);
      setInput("");
      return;
    }

    const result = commands[command];

    setHistory((current) => [...current, `> ${command}`]);

    if (!result) {
      setHistory((current) => [...current, `command not found: ${command}`]);
    } else {
      result.action?.();
      setHistory((current) => [...current, result.text]);
    }

    setInput("");
  }

  return (
    <section className="terminal-window">
      <div className="terminal-top">
        <div>
          <span></span><span></span><span></span>
        </div>
        <strong>tiny-terminal</strong>
      </div>

      <div className="terminal-body" onClick={() => document.querySelector(".terminal-input")?.focus()}>
        {history.map((line, index) => (
          <p key={`${line}-${index}`} className="terminal-line">{line}</p>
        ))}

        <form className="terminal-form" onSubmit={runCommand}>
          <span>&gt;</span>
          <input
            className="terminal-input"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            autoComplete="off"
            aria-label="Terminal command"
          />
        </form>
      </div>
    </section>
  );
}
