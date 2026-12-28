import React from "react";
import styled from "styled-components";
import { Link } from "react-router-dom";
import Tilt from "../Elements/Tilt";

import AddImage1 from "../../assets/img/add/1.jpg";
import AddImage2 from "../../assets/img/add/2.jpg";
import AddImage3 from "../../assets/img/add/3.jpg";
import AddImage4 from "../../assets/img/add/4.jpg";

const SERVICES = [
  {
    icon: "fa-pen-ruler",
    title: "Design Services",
    items: ["Analog/Digital Circuit Design", "Custom Circuit Design", "PCB Design", "Schematic Capture & Layout"],
  },
  {
    icon: "fa-microchip",
    title: "Electronics Development",
    items: ["Embedded Systems Development", "IoT Solutions", "Firmware Development", "Prototyping & Proof of Concept"],
  },
  {
    icon: "fa-industry",
    title: "Manufacturing Services",
    items: ["PCB Fabrication", "PCB Assembly", "Box Build", "Contract Manufacturing"],
  },
  {
    icon: "fa-vial-circle-check",
    title: "Testing & Validation",
    items: ["Circuit Testing", "Functional Testing", "Reliability Validation"],
  },
];

export default function Services() {
  return (
    <Wrapper id="services">
      <section className="container">
        <div className="section-head" data-reveal="0">
          <span className="eyebrow">What we do</span>
          <h1>
            Our <span className="grad-text">Services</span>
          </h1>
          <p>One partner for design, development, manufacturing and testing, from the first schematic to the final shipped unit.</p>
        </div>

        <Grid>
          {SERVICES.map((s, i) => (
            <Tilt key={s.title} max={5} className="card glass" data-reveal={i % 2}>
              <span className="index">0{i + 1}</span>
              <span className="ico">
                <i className={`fas ${s.icon}`} />
              </span>
              <h3>{s.title}</h3>
              <ul>
                {s.items.map((it) => (
                  <li key={it}>
                    <i className="fas fa-check" /> {it}
                  </li>
                ))}
              </ul>
            </Tilt>
          ))}
        </Grid>
      </section>

      <About className="container">
        <div className="text" data-reveal="0">
          <span className="eyebrow">About us</span>
          <h2>
            Engineering excellence, <span className="grad-text">built to last</span>
          </h2>
          <p>
            Agastya Global Circuits is a Bengaluru-based electronics design and manufacturing company. We build
            custom PCBs, power electronics and embedded products, and back every unit with rigorous testing, so
            our customers in automotive, industrial and defence sectors get reliable hardware delivered on time.
          </p>
          <Link to="/contact" className="btn btn-primary">
            Contact Us <i className="fas fa-arrow-right" />
          </Link>
        </div>
        <div className="mosaic" data-reveal="1">
          <img src={AddImage1} alt="Agastya facility" />
          <img src={AddImage2} alt="Agastya facility" />
          <img src={AddImage3} alt="Agastya facility" />
          <img src={AddImage4} alt="Agastya facility" />
        </div>
      </About>
    </Wrapper>
  );
}

const Wrapper = styled.section`
  width: 100%;
  padding: 150px 0 110px;
  min-height: 100vh;
  .section-head h1 {
    font-size: clamp(2.6rem, 6vw, 4.4rem);
    font-weight: 700;
    line-height: 1.05;
    margin: 16px 0 14px;
  }
`;
const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
  .card {
    position: relative;
    padding: 38px 34px;
    overflow: hidden;
    transition: border-color 0.3s ease, box-shadow 0.3s ease;
    background-image: radial-gradient(500px circle at var(--mx, 50%) var(--my, 0%), rgba(139, 92, 246, 0.16), transparent 60%);
  }
  .card:hover {
    border-color: var(--primary);
    box-shadow: var(--glow), var(--card-shadow);
  }
  .index {
    position: absolute;
    top: 22px;
    right: 28px;
    font-family: var(--font-display);
    font-size: 3.4rem;
    font-weight: 700;
    opacity: 0.07;
  }
  .ico {
    display: grid;
    place-items: center;
    width: 58px;
    height: 58px;
    border-radius: 18px;
    margin-bottom: 22px;
    background: var(--grad);
    color: #05060f;
    font-size: 1.4rem;
    box-shadow: 0 10px 30px rgba(139, 92, 246, 0.4);
  }
  h3 {
    font-size: 1.6rem;
    margin-bottom: 18px;
  }
  li {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 10px 0;
    color: var(--text-muted);
    border-top: 1px solid var(--border);
    transition: color 0.2s ease, padding-left 0.2s ease;
  }
  li:hover {
    color: var(--text);
    padding-left: 6px;
  }
  li i {
    color: var(--primary);
    font-size: 0.8rem;
  }
  @media (max-width: 760px) {
    grid-template-columns: 1fr;
  }
`;
const About = styled.section`
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: center;
  gap: 56px;
  margin-top: 130px;
  h2 {
    font-size: clamp(2rem, 4vw, 3.1rem);
    line-height: 1.1;
    margin: 16px 0;
  }
  p {
    color: var(--text-muted);
    font-size: 1.05rem;
    margin-bottom: 30px;
  }
  .mosaic {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 14px;
  }
  .mosaic img {
    width: 100%;
    height: 190px;
    object-fit: cover;
    border-radius: 22px;
    border: 1px solid var(--border);
    transition: transform 0.5s ease, box-shadow 0.4s ease;
  }
  .mosaic img:nth-child(even) {
    margin-top: 30px;
  }
  .mosaic img:nth-child(odd) {
    margin-bottom: 30px;
  }
  .mosaic img:hover {
    transform: scale(1.04) rotate(-1deg);
    box-shadow: var(--glow);
  }
  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    text-align: center;
  }
`;
