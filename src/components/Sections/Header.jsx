import React, { useEffect, useState } from "react";
import styled, { keyframes } from "styled-components";
import { Link } from "react-router-dom";
import Tilt from "../Elements/Tilt";
import CountUp from "../Elements/CountUp";

import ProjectImg1 from "../../assets/img/domains/automotive.png";
import ProjectImg2 from "../../assets/img/domains/commercial.png";
import ProjectImg3 from "../../assets/img/domains/plain1.png";
import ClientLogo01 from "../../assets/img/clients/logo01.svg";
import ClientLogo02 from "../../assets/img/clients/logo02.svg";
import ClientLogo03 from "../../assets/img/clients/logo03.svg";
import ClientLogo04 from "../../assets/img/clients/logo04.svg";
import ClientLogo05 from "../../assets/img/clients/logo05.svg";
import ClientLogo06 from "../../assets/img/clients/logo06.svg";

const WORDS = ["Circuits", "PCBs", "Power Systems", "Innovation"];

const TICKER = ["Circuit Design", "PCB Fabrication", "PCB Assembly", "Embedded Systems", "IoT Solutions", "Box Build", "Testing & Validation", "Power Electronics"];

const STATS = [
  { end: 40, suffix: "", label: "Max PCB layers" },
  { end: 500, suffix: "W", label: "Max output power" },
  { end: 3, suffix: "", label: "Industries served" },
  { end: 100, suffix: "%", label: "Quality tested" },
];

const INDUSTRIES = [
  { img: ProjectImg1, icon: "fa-car-side", title: "Automotive", text: "Robust power and control electronics built for demanding vehicle environments." },
  { img: ProjectImg2, icon: "fa-industry", title: "Commercial & Industrial", text: "Efficient converters, controllers and PCBs for automation and commercial systems." },
  { img: ProjectImg3, icon: "fa-shield-halved", title: "Defence", text: "High-reliability, precision-tested electronics for mission-critical applications." },
];

const PROCESS = [
  { icon: "fa-pen-ruler", title: "Design", text: "Schematic capture, layout and simulation." },
  { icon: "fa-microchip", title: "Prototype", text: "Rapid proofs of concept and firmware bring-up." },
  { icon: "fa-industry", title: "Manufacture", text: "Multilayer PCB fabrication, assembly and box build." },
  { icon: "fa-vial-circle-check", title: "Validate", text: "Functional and reliability testing before delivery." },
];

const LOGOS = [ClientLogo01, ClientLogo02, ClientLogo03, ClientLogo04, ClientLogo05, ClientLogo06];

const PINS = [60, 100, 140, 180, 220, 260, 300, 340];
const TRACES = [
  "M60 20 V60 H120 V100 H200",
  "M140 20 V70 H180 V110 H200",
  "M220 20 V50 H280 V110 H200",
  "M300 20 V90 H240 V120 H200",
  "M60 380 V340 H120 V300 H200",
  "M140 380 V330 H180 V290 H200",
  "M220 380 V350 H280 V290 H200",
  "M300 380 V310 H240 V280 H200",
  "M20 140 H70 V160 H130",
  "M20 260 H70 V240 H130",
  "M380 140 H330 V160 H270",
  "M380 260 H330 V240 H270",
];

function ChipArt() {
  return (
    <svg className="chipart" viewBox="0 0 400 400" role="img" aria-label="Glowing microchip with circuit traces">
      <defs>
        <linearGradient id="chipGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#22d3ee" />
          <stop offset="55%" stopColor="#8b5cf6" />
          <stop offset="100%" stopColor="#f472b6" />
        </linearGradient>
        <radialGradient id="chipGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="200" cy="200" r="190" fill="url(#chipGlow)" />
      <g stroke="url(#chipGrad)" strokeWidth="0.5" opacity="0.12">
        {[40, 80, 120, 160, 200, 240, 280, 320, 360].map((v) => (
          <g key={v}>
            <line x1={v} y1="0" x2={v} y2="400" />
            <line x1="0" y1={v} x2="400" y2={v} />
          </g>
        ))}
      </g>
      <g className="orbit">
        <circle cx="200" cy="200" r="175" fill="none" stroke="url(#chipGrad)" strokeWidth="1" strokeDasharray="4 10" opacity="0.5" />
        <circle cx="200" cy="25" r="6" fill="#f472b6" />
        <circle cx="375" cy="200" r="4" fill="#22d3ee" />
        <circle cx="76" cy="324" r="5" fill="#8b5cf6" />
      </g>
      <polyline
        className="wave"
        points="20,372 70,372 85,352 100,392 115,362 130,372 380,372"
        fill="none"
        stroke="#22d3ee"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.8"
      />
      <g fill="none" stroke="url(#chipGrad)" strokeWidth="1.5" opacity="0.9">
        {[[90, 60], [310, 60], [90, 340], [310, 340]].map(([x, y], i) => (
          <g key={i} className="smd" style={{ animationDelay: `${i * 0.6}s` }}>
            <rect x={x - 12} y={y - 5} width="24" height="10" rx="2" fill="rgba(10,12,30,0.9)" />
            <line x1={x - 18} y1={y} x2={x - 12} y2={y} />
            <line x1={x + 12} y1={y} x2={x + 18} y2={y} />
          </g>
        ))}
      </g>
      <g fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {TRACES.map((d, i) => (
          <g key={i}>
            <path d={d} stroke="url(#chipGrad)" opacity="0.28" pathLength="1" className="build" style={{ animationDelay: `${i * 0.25}s` }} />
            <path d={d} stroke="url(#chipGrad)" className="pulse" style={{ animationDelay: `${i * 0.35}s` }} />
          </g>
        ))}
      </g>
      {PINS.map((p) => (
        <g key={p} fill="url(#chipGrad)" opacity="0.85">
          <rect x={p - 3} y="132" width="6" height="14" rx="2" />
          <rect x={p - 3} y="254" width="6" height="14" rx="2" />
        </g>
      ))}
            {TRACES.slice(0, 8).map((d, i) => (
        <circle key={i} r="3.5" fill="#fff" className="packet">
          <animateMotion dur={`${3 + (i % 4) * 0.6}s`} begin={`${i * 0.4}s`} repeatCount="indefinite" path={d} />
        </circle>
      ))}
      <rect x="130" y="130" width="140" height="140" rx="22" fill="rgba(10,12,30,0.85)" stroke="url(#chipGrad)" strokeWidth="3" className="die" />
      <rect x="150" y="150" width="100" height="100" rx="14" fill="none" stroke="url(#chipGrad)" strokeWidth="1.5" opacity="0.6" />
      <g stroke="url(#chipGrad)" strokeWidth="0.8" opacity="0.35">
        {[170, 185, 215, 230].map((v) => (
          <g key={v}>
            <line x1={v} y1="238" x2={v} y2="244" />
            <line x1={v} y1="156" x2={v} y2="162" />
          </g>
        ))}
      </g>
      <text x="200" y="196" textAnchor="middle" fontFamily="Space Grotesk, Inter, sans-serif" fontWeight="700" fontSize="30" fill="url(#chipGrad)">
        AGC
      </text>
      <text x="200" y="222" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="11" letterSpacing="3" fill="#9aa1c7">
        CIRCUITS
      </text>
      {[[60, 20], [300, 20], [60, 380], [300, 380], [20, 140], [380, 260]].map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="9" fill="none" stroke="#22d3ee" strokeWidth="1" opacity="0.5" />
          <circle cx={x} cy={y} r="5" fill="#22d3ee" className="node" style={{ animationDelay: `${i * 0.4}s` }} />
        </g>
      ))}
    </svg>
  );
}

function RotatingWord() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % WORDS.length), 2600);
    return () => clearInterval(t);
  }, []);
  return (
    <Word key={i} className="grad-text">
      {WORDS[i]}
    </Word>
  );
}

export default function Header() {
  return (
    <Wrapper id="home">
      <Hero className="container">
        <HeroText>
          <span className="eyebrow">Electronics Design &amp; Manufacturing</span>
          <h1>
            Powering tomorrow's
            <br />
            <RotatingWord />
          </h1>
          <p>
            Agastya Global Circuits delivers end-to-end electronics solutions: circuit design, multilayer PCB
            fabrication, assembly and rigorous testing. Our quality-first, customer-first approach serves
            automotive, industrial and defence clients across India.
          </p>
          <div className="actions">
            <Link to="/services" className="btn btn-primary">
              Explore Services <i className="fas fa-arrow-right" />
            </Link>
            <Link to="/contact" className="btn btn-ghost">
              Get a Quote
            </Link>
          </div>
        </HeroText>

        <HeroVisual>
          <Tilt max={10} className="tilt">
            <div className="frame glass">
              <ChipArt />
              <div className="scan" />
            </div>
          </Tilt>
          <Chip className="glass c1">
            <i className="fas fa-bolt" /> Up to 500W
          </Chip>
          <Chip className="glass c2">
            <i className="fas fa-layer-group" /> 40-layer PCBs
          </Chip>
          <Chip className="glass c3">
            <i className="fas fa-shield-halved" /> Defence grade
          </Chip>
          <Chip className="glass c4">
            <i className="fas fa-vial-circle-check" /> 100% tested
          </Chip>
          <Ring />
          {[[8, 20, 0], [90, 10, 1.2], [96, 70, 2.1], [4, 80, 0.7], [50, 98, 1.6]].map(([l, t, d], i) => (
            <Spark key={i} style={{ left: `${l}%`, top: `${t}%`, animationDelay: `${d}s` }} />
          ))}
        </HeroVisual>
      </Hero>

      <Ticker aria-hidden="true">
        <div className="track">
          {[...TICKER, ...TICKER].map((t, i) => (
            <span key={i}>
              <i className="fas fa-microchip" /> {t}
            </span>
          ))}
        </div>
      </Ticker>

      <section className="container">
        <StatsGrid data-reveal="0">
          {STATS.map((s) => (
            <div key={s.label} className="glass stat">
              <strong className="grad-text">
                <CountUp end={s.end} suffix={s.suffix} />
              </strong>
              <span>{s.label}</span>
            </div>
          ))}
        </StatsGrid>
      </section>

      <Block className="container">
        <div className="section-head" data-reveal="0">
          <span className="eyebrow">Industries</span>
          <h2>
            Built for sectors where <span className="grad-text">reliability</span> matters
          </h2>
          <p>Specialised electronics for the sectors where failure is not an option.</p>
        </div>
        <Cards>
          {INDUSTRIES.map((c, i) => (
            <Tilt key={c.title} max={6} className="card glass" data-reveal={i}>
              <div className="thumb">
                <img src={c.img} alt={c.title} />
              </div>
              <div className="body">
                <span className="ico">
                  <i className={`fas ${c.icon}`} />
                </span>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </div>
            </Tilt>
          ))}
        </Cards>
      </Block>

      <Block className="container">
        <div className="section-head" data-reveal="0">
          <span className="eyebrow">How we work</span>
          <h2>
            From schematic to <span className="grad-text">shipped unit</span>
          </h2>
          <p>One team, one roof, every stage of the product lifecycle.</p>
        </div>
        <Steps>
          {PROCESS.map((p, i) => (
            <div className="step glass" key={p.title} data-reveal={i}>
              <span className="num">0{i + 1}</span>
              <span className="ico">
                <i className={`fas ${p.icon}`} />
              </span>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </div>
          ))}
        </Steps>
      </Block>

      <Block className="container">
        <div className="section-head" data-reveal="0">
          <span className="eyebrow">Clients</span>
          <h2>
            Trusted by <span className="grad-text">leading brands</span>
          </h2>
          <p>Quality, precision and on-time delivery, project after project.</p>
        </div>
        <Logos data-reveal="0">
          <div className="track">
            {[...LOGOS, ...LOGOS, ...LOGOS, ...LOGOS].map((l, i) => (
              <div className="logo" key={i}>
                <img src={l} alt="client logo" />
              </div>
            ))}
          </div>
        </Logos>
      </Block>

      <section className="container">
        <Cta className="glass" data-reveal="0">
          <div>
            <h2>
              Have a project in <span className="grad-text">mind?</span>
            </h2>
            <p>Explore our product range or tell us what you need and we'll engineer it.</p>
          </div>
          <div className="actions">
            <Link to="/products" className="btn btn-primary">
              View Products
            </Link>
            <Link to="/contact" className="btn btn-ghost">
              Contact Us
            </Link>
          </div>
        </Cta>
      </section>
    </Wrapper>
  );
}

const rise = keyframes`
  from { opacity: 0; transform: translateY(24px) scale(0.98); }
  to { opacity: 1; transform: none; }
`;
const floatY = keyframes`
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-14px); }
`;
const spin = keyframes` to { transform: rotate(360deg); } `;
const dash = keyframes` from { stroke-dashoffset: 278; } to { stroke-dashoffset: 0; } `;
const breathe = keyframes`
  0%, 100% { filter: drop-shadow(0 0 4px rgba(34, 211, 238, 0.4)); }
  50% { filter: drop-shadow(0 0 16px rgba(139, 92, 246, 0.9)); }
`;
const blip = keyframes`
  0%, 100% { opacity: 0.3; }
  50% { opacity: 1; }
`;
const scroll = keyframes` to { transform: translateX(-50%); } `;
const build = keyframes`
  0% { stroke-dashoffset: 1; opacity: 0; }
  5% { opacity: 0.6; }
  35%, 85% { stroke-dashoffset: 0; opacity: 0.45; }
  100% { stroke-dashoffset: 0; opacity: 0; }
`;
const assemble = keyframes`
  0%, 20% { opacity: 0; transform: scale(0.6); }
  40%, 85% { opacity: 1; transform: scale(1); }
  100% { opacity: 0; transform: scale(1); }
`;
const scan = keyframes`
  0% { top: -20%; }
  100% { top: 120%; }
`;

const Wrapper = styled.div`
  width: 100%;
  padding-top: 90px;
  overflow: hidden;
`;
const Word = styled.span`
  display: inline-block;
  animation: ${rise} 0.6s ease both, shine 6s linear infinite;
`;
const Hero = styled.section`
  display: grid;
  grid-template-columns: 1.05fr 0.95fr;
  align-items: center;
  gap: 40px;
  min-height: min(calc(100vh - 90px), 820px);
  padding-top: 40px;
  padding-bottom: 40px;
  @media (max-width: 960px) {
    grid-template-columns: 1fr;
    text-align: center;
    min-height: 0;
    padding-top: 60px;
  }
`;
const HeroText = styled.div`
  h1 {
    font-size: clamp(2.6rem, 6.2vw, 5rem);
    font-weight: 700;
    line-height: 1.02;
    margin: 22px 0;
  }
  p {
    max-width: 540px;
    color: var(--text-muted);
    font-size: 1.1rem;
    margin-bottom: 36px;
  }
  .actions {
    display: flex;
    flex-wrap: wrap;
    gap: 14px;
  }
  @media (max-width: 960px) {
    p {
      margin-left: auto;
      margin-right: auto;
    }
    .actions {
      justify-content: center;
    }
  }
`;
const HeroVisual = styled.div`
  position: relative;
  padding: 30px;
  .tilt {
    position: relative;
    z-index: 2;
  }
  .frame {
    position: relative;
    overflow: hidden;
    padding: 10px;
    border-radius: 32px;
    box-shadow: var(--glow), var(--card-shadow);
    img {
      display: block;
      width: 100%;
      border-radius: 24px;
    }
    .chipart {
      display: block;
      width: 100%;
      height: auto;
      border-radius: 24px;
      background: radial-gradient(circle at 50% 50%, rgba(139, 92, 246, 0.12), transparent 70%);
    }
    .pulse {
      stroke-dasharray: 18 260;
      animation: ${dash} 3.2s linear infinite;
    }
    .die {
      animation: ${breathe} 3s ease-in-out infinite;
    }
    .node {
      animation: ${blip} 2s ease-in-out infinite;
    }
    .packet {
      filter: drop-shadow(0 0 5px #22d3ee);
    }
    .build {
      stroke-dasharray: 1;
      animation: ${build} 12s ease-in-out infinite;
    }
    .smd {
      transform-box: fill-box;
      transform-origin: center;
      animation: ${assemble} 12s ease-in-out infinite;
    }
    .orbit {
      transform-origin: 200px 200px;
      animation: ${spin} 24s linear infinite;
    }
    .wave {
      stroke-dasharray: 400;
      animation: ${dash} 3s ease-in-out infinite alternate;
    }
  }
  .scan {
    position: absolute;
    left: 0;
    width: 100%;
    height: 18%;
    background: linear-gradient(transparent, rgba(34, 211, 238, 0.28), transparent);
    animation: ${scan} 4.5s linear infinite;
    pointer-events: none;
  }
`;
const Chip = styled.div`
  position: absolute;
  z-index: 3;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 18px;
  border-radius: 999px;
  font-family: var(--font-display);
  font-weight: 600;
  font-size: 0.88rem;
  white-space: nowrap;
  animation: ${floatY} 5s ease-in-out infinite;
  i {
    color: var(--primary);
  }
  &.c1 {
    top: 2%;
    left: -2%;
  }
  &.c2 {
    bottom: 12%;
    left: -6%;
    animation-delay: -1.7s;
  }
  &.c3 {
    top: 42%;
    right: -4%;
    animation-delay: -3.2s;
    i {
      color: var(--accent);
    }
  }
  &.c4 {
    top: 14%;
    right: -2%;
    animation-delay: -2.4s;
    i {
      color: #f472b6;
    }
  }
  @media (max-width: 560px) {
    font-size: 0.74rem;
    padding: 7px 12px;
  }
`;
const Spark = styled.span`
  position: absolute;
  z-index: 1;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--primary);
  box-shadow: 0 0 14px var(--primary), 0 0 28px var(--secondary);
  animation: ${floatY} 4s ease-in-out infinite, ${blip} 2.4s ease-in-out infinite;
`;
const Ring = styled.div`
  position: absolute;
  inset: -2%;
  border-radius: 50%;
  border: 1px dashed var(--border);
  animation: ${spin} 40s linear infinite;
  &::after {
    content: "";
    position: absolute;
    top: 8%;
    left: 50%;
    width: 12px;
    height: 12px;
    border-radius: 50%;
    background: var(--primary);
    box-shadow: 0 0 20px var(--primary);
  }
`;
const Ticker = styled.div`
  overflow: hidden;
  border-top: 1px solid var(--border);
  border-bottom: 1px solid var(--border);
  background: var(--bg-alt);
  padding: 16px 0;
  mask-image: linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent);
  -webkit-mask-image: linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent);
  .track {
    display: flex;
    width: max-content;
    gap: 48px;
    animation: ${scroll} 30s linear infinite;
  }
  span {
    font-family: var(--font-display);
    font-size: 1.05rem;
    font-weight: 500;
    color: var(--text-muted);
    white-space: nowrap;
  }
  i {
    color: var(--primary);
    margin-right: 8px;
  }
`;
const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 18px;
  margin-top: 70px;
  .stat {
    padding: 28px 22px;
    text-align: center;
    display: flex;
    flex-direction: column;
    gap: 4px;
  }
  strong {
    font-family: var(--font-display);
    font-size: clamp(2.2rem, 4vw, 3.4rem);
    line-height: 1.1;
  }
  .stat > span {
    color: var(--text-muted);
    font-size: 0.92rem;
  }
  @media (max-width: 760px) {
    grid-template-columns: repeat(2, 1fr);
  }
`;
const Block = styled.section`
  padding-top: 120px;
`;
const Cards = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
  .card {
    overflow: hidden;
    transition: border-color 0.3s ease, box-shadow 0.3s ease;
    &:hover {
      border-color: var(--primary);
      box-shadow: var(--glow), var(--card-shadow);
    }
  }
  .thumb {
    height: 210px;
    overflow: hidden;
    background: linear-gradient(135deg, rgba(34, 211, 238, 0.12), rgba(139, 92, 246, 0.16));
    display: flex;
    align-items: center;
    justify-content: center;
    img {
      height: 100%;
      width: 100%;
      object-fit: cover;
      transition: transform 0.6s ease;
    }
  }
  .card:hover .thumb img {
    transform: scale(1.08);
  }
  .body {
    position: relative;
    padding: 34px 26px 28px;
  }
  .ico {
    position: absolute;
    top: -24px;
    left: 26px;
    width: 48px;
    height: 48px;
    display: grid;
    place-items: center;
    border-radius: 14px;
    background: var(--grad);
    color: #05060f;
    font-size: 1.1rem;
    box-shadow: 0 8px 24px rgba(139, 92, 246, 0.4);
  }
  h3 {
    font-size: 1.35rem;
    margin-bottom: 8px;
  }
  p {
    color: var(--text-muted);
    font-size: 0.97rem;
  }
  @media (max-width: 960px) {
    grid-template-columns: 1fr;
  }
`;
const Steps = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  position: relative;
  .step {
    position: relative;
    padding: 30px 24px;
    transition: transform 0.3s ease, border-color 0.3s ease;
    &:hover {
      transform: translateY(-8px);
      border-color: var(--secondary);
    }
  }
  .num {
    position: absolute;
    top: 18px;
    right: 22px;
    font-family: var(--font-display);
    font-size: 2.6rem;
    font-weight: 700;
    color: var(--text);
    opacity: 0.07;
  }
  .ico {
    display: grid;
    place-items: center;
    width: 52px;
    height: 52px;
    margin-bottom: 18px;
    border-radius: 16px;
    background: var(--surface-strong);
    border: 1px solid var(--border);
    color: var(--primary);
    font-size: 1.2rem;
  }
  h3 {
    font-size: 1.2rem;
    margin-bottom: 6px;
  }
  p {
    color: var(--text-muted);
    font-size: 0.94rem;
  }
  @media (max-width: 960px) {
    grid-template-columns: repeat(2, 1fr);
  }
  @media (max-width: 520px) {
    grid-template-columns: 1fr;
  }
`;
const Logos = styled.div`
  overflow: hidden;
  mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent);
  -webkit-mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent);
  .track {
    display: flex;
    width: max-content;
    gap: 22px;
    animation: ${scroll} 45s linear infinite;
  }
  &:hover .track {
    animation-play-state: paused;
  }
  .logo {
    width: 220px;
    height: 120px;
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 18px 26px;
    border-radius: 18px;
    background: var(--logo-tile);
    border: 1px solid var(--border);
    transition: transform 0.3s ease, box-shadow 0.3s ease;
    &:hover {
      transform: translateY(-4px);
      box-shadow: var(--glow);
    }
  }
  img {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }
`;
const Cta = styled.div`
  margin: 120px auto 100px;
  padding: 56px 48px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 30px;
  flex-wrap: wrap;
  background: linear-gradient(135deg, rgba(34, 211, 238, 0.1), rgba(139, 92, 246, 0.14), rgba(244, 114, 182, 0.1));
  h2 {
    font-size: clamp(1.8rem, 3.6vw, 2.8rem);
    line-height: 1.1;
    margin-bottom: 10px;
  }
  p {
    color: var(--text-muted);
    max-width: 480px;
  }
  .actions {
    display: flex;
    gap: 14px;
    flex-wrap: wrap;
  }
  @media (max-width: 760px) {
    padding: 36px 24px;
    text-align: center;
    justify-content: center;
    p {
      margin: 0 auto;
    }
  }
`;
