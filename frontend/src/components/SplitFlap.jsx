import { useEffect, useRef } from "react";
import gsap from "gsap";

const CHARS = " ABCDEFGHIJKLMNOPQRSTUVWXYZ-.";
const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const normalise = (word, cells) =>
  word
    .toUpperCase()
    .normalize("NFD")
    .replace(/[^A-Z .-]/g, "")
    .slice(0, cells)
    .padEnd(cells, " ");

/**
 * Split-flap board. Each cell flips through the character drum until it lands on its target letter.
 * Runs on GSAP's ticker (the app's single clock). If `word` is not given it cycles `idleWords`,
 * paused while off screen and disabled under reduced motion.
 */
const SplitFlap = ({ word, idleWords = [], cells = 9, className = "", label = "Destination" }) => {
  const boardRef = useRef(null);
  const spans = useRef([]);
  const current = useRef(Array(cells).fill(" "));
  const target = useRef(Array(cells).fill(" "));
  const delayLeft = useRef(Array(cells).fill(0));
  const idleIndex = useRef(0);
  const visible = useRef(true);
  const shown = useRef("");

  const setTarget = (w) => {
    const next = normalise(w, cells).split("");
    shown.current = w;
    if (boardRef.current) boardRef.current.setAttribute("aria-label", `${label}: ${w || "none"}`);
    if (reduced()) {
      next.forEach((c, i) => {
        current.current[i] = c;
        if (spans.current[i]) spans.current[i].textContent = c;
      });
      target.current = next;
      return;
    }
    target.current = next;
    // left-to-right stagger, like a real board settling
    delayLeft.current = next.map((_, i) => i * 2);
  };

  // drive the flaps from the shared ticker
  useEffect(() => {
    let acc = 0;
    const tick = (time, delta) => {
      if (!visible.current) return;
      acc += delta;
      if (acc < 55) return; // ~18 flips per second
      acc = 0;
      current.current.forEach((c, i) => {
        if (delayLeft.current[i] > 0) {
          delayLeft.current[i] -= 1;
          return;
        }
        const goal = target.current[i];
        if (c === goal) return;
        const next = CHARS[(CHARS.indexOf(c) + 1) % CHARS.length];
        current.current[i] = next;
        const el = spans.current[i];
        if (el) {
          el.textContent = next;
          gsap.fromTo(el, { scaleY: 0.2, yPercent: -18 }, { scaleY: 1, yPercent: 0, duration: 0.05, ease: "power1.out" });
        }
      });
    };
    gsap.ticker.add(tick);
    return () => gsap.ticker.remove(tick);
  }, []);

  // pause off screen
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => (visible.current = e.isIntersecting));
    if (boardRef.current) io.observe(boardRef.current);
    return () => io.disconnect();
  }, []);

  // controlled word
  useEffect(() => {
    if (word) setTarget(word);
  }, [word]);

  // idle cycle on the same clock
  useEffect(() => {
    if (word || !idleWords.length) return;
    setTarget(idleWords[idleIndex.current % idleWords.length]);
    if (reduced()) return;
    const call = gsap.delayedCall(3.6, function loop() {
      idleIndex.current += 1;
      setTarget(idleWords[idleIndex.current % idleWords.length]);
      call.restart(true);
    });
    return () => call.kill();
  }, [word, idleWords.join("|")]);

  return (
    <div ref={boardRef} role="img" aria-label={`${label}: ${shown.current}`} className={`flap-board ${className}`} style={{ "--cells": cells }}>
      {Array.from({ length: cells }).map((_, i) => (
        <div className="flap" key={i} aria-hidden="true">
          <span ref={(el) => (spans.current[i] = el)}> </span>
        </div>
      ))}
    </div>
  );
};

export default SplitFlap;
