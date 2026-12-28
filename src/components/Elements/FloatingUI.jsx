import React, { useEffect, useState } from "react";
import styled from "styled-components";
import { whatsappUrl } from "../../whatsapp";

export default function FloatingUI() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(window.scrollY / max, 1) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <>
      <Progress style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />
      <Stack>
        <button
          type="button"
          className={`fab top glass ${progress > 0.08 ? "show" : ""}`}
          aria-label="Back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <i className="fas fa-arrow-up" />
        </button>
        <a
          className="fab wa"
          href={whatsappUrl("Hello Agastya Global Circuits, I'd like to enquire.")}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          title="Chat on WhatsApp"
        >
          <i className="fab fa-whatsapp" />
        </a>
      </Stack>
    </>
  );
}

const Progress = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 3px;
  z-index: 1001;
  background: var(--grad);
  transform-origin: left;
  pointer-events: none;
`;
const Stack = styled.div`
  position: fixed;
  right: 20px;
  bottom: 22px;
  z-index: 998;
  display: flex;
  flex-direction: column;
  gap: 12px;
  .fab {
    width: 48px;
    height: 48px;
    border-radius: 50%;
    display: grid;
    place-items: center;
    font-size: 1.15rem;
    color: var(--text);
    cursor: pointer;
    border: 1px solid var(--border);
    transition: transform 0.25s ease, opacity 0.25s ease, box-shadow 0.25s ease;
    &:hover {
      transform: translateY(-3px);
      box-shadow: var(--glow);
    }
  }
  .top {
    opacity: 0;
    pointer-events: none;
    transform: translateY(10px);
    &.show {
      opacity: 1;
      pointer-events: auto;
      transform: none;
    }
  }
  .wa {
    background: #25d366;
    color: #fff;
    font-size: 1.5rem;
    border-color: transparent;
    box-shadow: 0 8px 26px rgba(37, 211, 102, 0.45);
  }
`;
