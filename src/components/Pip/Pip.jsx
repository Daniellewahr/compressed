import { useEffect, useRef, useState } from "react";
import "./Pip.css";

export default function Pip() {
  const [x, setX] = useState(80);
  const [direction, setDirection] = useState(1);
  const [speech, setSpeech] = useState("hi, i'm Pip ✦");
  const [sleeping, setSleeping] = useState(false);
  const idleTimer = useRef(null);

  useEffect(() => {
    const wake = () => {
      setSleeping(false);
      clearTimeout(idleTimer.current);
      idleTimer.current = setTimeout(() => {
        setSleeping(true);
        setSpeech("zzz...");
      }, 45000);
    };

    window.addEventListener("mousemove", wake);
    window.addEventListener("scroll", wake);
    window.addEventListener("click", wake);
    wake();

    return () => {
      window.removeEventListener("mousemove", wake);
      window.removeEventListener("scroll", wake);
      window.removeEventListener("click", wake);
      clearTimeout(idleTimer.current);
    };
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      if (sleeping) return;

      setX((current) => {
        const max = window.innerWidth - 150;
        let next = current + direction * 58;

        if (next >= max) {
          setDirection(-1);
          next = max;
        }

        if (next <= 20) {
          setDirection(1);
          next = 20;
        }

        return next;
      });
    }, 900);

    return () => clearInterval(interval);
  }, [direction, sleeping]);

  useEffect(() => {
    const interval = setInterval(() => {
      if (sleeping) return;
      const phrases = ["quack ✦", "debug snack?", "ship it 🧡", "waddle waddle~"];
      setSpeech(phrases[Math.floor(Math.random() * phrases.length)]);
    }, 7000);

    return () => clearInterval(interval);
  }, [sleeping]);

  return (
    <div className={`pip ${sleeping ? "pip--sleeping" : ""}`} style={{ left: x }}>
      <div className="pip-speech">{speech}</div>
      <div className="pip-duck" style={{ transform: `scaleX(${direction})` }}>
        <div className="pip-head">
          <span className="pip-eye"></span>
          <span className="pip-cheek"></span>
          <span className="pip-beak"></span>
        </div>
        <div className="pip-body">
          <span className="pip-wing"></span>
        </div>
        <span className="pip-foot pip-foot-one"></span>
        <span className="pip-foot pip-foot-two"></span>
      </div>
    </div>
  );
}
