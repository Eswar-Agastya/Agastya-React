import React, { useState } from "react";
import styled from "styled-components";
import { Link } from "react-router-dom";
import { whatsappUrl } from "../../whatsapp";
import Tilt from "../Elements/Tilt";
import CountUp from "../Elements/CountUp";

import ProductImg1 from "../../assets/img/projects/AC_DC121.png";
import ProductImg2 from "../../assets/img/projects/AC_DC12.png";
import ProductImg3 from "../../assets/img/projects/DC-DC1.png";
import ProductImg4 from "../../assets/img/projects/BLDC1.png";
import ProductImg5 from "../../assets/img/projects/DC-Motor-Controller1.png";
import ProductImg6 from "../../assets/img/projects/pcb.png";

const productData = [
  { img: ProductImg1, category: "Power Supplies", title: "AC - DC Converter", specs: [["Voltage Range", "5V - 24V"], ["Output Power", "40W - 100W"]] },
  { img: ProductImg2, category: "Power Supplies", title: "AC - DC Converter", specs: [["Voltage Range", "12V - 54V"], ["Output Power", "500W"]] },
  { img: ProductImg3, category: "Power Supplies", title: "DC - DC Converter", specs: [["Input Voltage", "36V - 120V"], ["Output", "5V - 72V & up to 10A"]] },
  { img: ProductImg4, category: "Motor Control", title: "BLDC Fan Controller", specs: [["Input AC Range", "190V - 260V"], ["Output DC Power", "35W"]] },
  { img: ProductImg5, category: "Motor Control", title: "DC Motor Controller", specs: [["Input Voltage", "12V - 16V"], ["Output Power", "50W - 250W"]] },
  { img: ProductImg6, category: "PCB", title: "PCB Fabrication", specs: [["Multilayer PCBs", "up to 40 layers"]] },
];

const categories = ["All", "Power Supplies", "Motor Control", "PCB"];

export default function Products() {
  const [active, setActive] = useState("All");
  const visible = productData.filter((p) => active === "All" || p.category === active);

  return (
    <Wrapper id="products">
      <Hero className="container" data-reveal="0">
        <span className="eyebrow">Agastya Global Circuits</span>
        <h1>
          Our <span className="grad-text">Products</span>
        </h1>
        <p>
          Power supplies, motor controllers and multilayer PCBs, engineered for automotive, industrial and defence
          applications. Tell us your specification and we can tailor it.
        </p>
        <Stats>
          <div className="glass">
            <strong className="grad-text">
              <CountUp end={productData.length} />
            </strong>
            <span>Product lines</span>
          </div>
          <div className="glass">
            <strong className="grad-text">
              <CountUp end={40} />
            </strong>
            <span>Max PCB layers</span>
          </div>
          <div className="glass">
            <strong className="grad-text">
              <CountUp end={500} suffix="W" />
            </strong>
            <span>Max output power</span>
          </div>
        </Stats>
      </Hero>

      <div className="container">
        <Filters role="tablist">
          {categories.map((c) => (
            <Chip key={c} type="button" role="tab" aria-selected={active === c} $active={active === c} onClick={() => setActive(c)}>
              {c}
            </Chip>
          ))}
        </Filters>

        <ProductGrid>
          {visible.map((product) => (
            <Tilt key={product.title + product.specs[0][1]} max={6} className="card glass">
              <div className="media">
                <span className="badge">{product.category}</span>
                <img src={product.img} alt={product.title} />
              </div>
              <div className="content">
                <h3>{product.title}</h3>
                <div className="specs">
                  {product.specs.map(([label, value]) => (
                    <div key={label}>
                      <span>{label}</span>
                      <strong>{value}</strong>
                    </div>
                  ))}
                </div>
                <a
                  className="btn btn-ghost enquire"
                  href={whatsappUrl(
                    `Hello Agastya Global Circuits, I'd like to enquire about: ${product.title} (${product.specs
                      .map(([l, v]) => `${l}: ${v}`)
                      .join(", ")})`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Enquire on WhatsApp <i className="fab fa-whatsapp" />
                </a>
              </div>
            </Tilt>
          ))}
        </ProductGrid>

        <Cta className="glass">
          <div>
            <h2>
              Need a <span className="grad-text">custom design?</span>
            </h2>
            <p>Tell us your requirements and our engineers will build it for you.</p>
          </div>
          <Link to="/contact" className="btn btn-primary">
            Talk to our team <i className="fas fa-arrow-right" />
          </Link>
        </Cta>
      </div>
    </Wrapper>
  );
}

const Wrapper = styled.section`
  padding: 150px 0 100px;
  min-height: 100vh;
`;
const Hero = styled.div`
  text-align: center;
  max-width: 820px;
  margin: 0 auto 60px;
  h1 {
    font-size: clamp(2.6rem, 6vw, 4.4rem);
    font-weight: 700;
    line-height: 1.05;
    margin: 18px 0 16px;
  }
  p {
    color: var(--text-muted);
    font-size: 1.1rem;
  }
`;
const Stats = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  margin-top: 40px;
  > div {
    padding: 22px 12px;
    display: flex;
    flex-direction: column;
  }
  strong {
    font-family: var(--font-display);
    font-size: clamp(1.8rem, 4vw, 2.8rem);
    line-height: 1.1;
  }
  > div > span {
    color: var(--text-muted);
    font-size: 0.85rem;
  }
`;
const Filters = styled.div`
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  justify-content: center;
  margin-bottom: 44px;
`;
const Chip = styled.button`
  padding: 10px 24px;
  border-radius: 999px;
  cursor: pointer;
  font-family: var(--font-display);
  font-weight: 600;
  font-size: 0.92rem;
  color: ${(p) => (p.$active ? "#05060f" : "var(--text)")};
  background: ${(p) => (p.$active ? "var(--grad)" : "var(--surface)")};
  border: 1px solid ${(p) => (p.$active ? "transparent" : "var(--border)")};
  box-shadow: ${(p) => (p.$active ? "0 8px 26px rgba(139, 92, 246, 0.4)" : "none")};
  transition: all 0.25s ease;
  &:hover {
    transform: translateY(-2px);
    border-color: var(--primary);
  }
`;
const ProductGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
  .card {
    overflow: hidden;
    display: flex;
    flex-direction: column;
    transition: border-color 0.3s ease, box-shadow 0.3s ease;
  }
  .card:hover {
    border-color: var(--primary);
    box-shadow: var(--glow), var(--card-shadow);
  }
  .media {
    position: relative;
    flex-shrink: 0;
    height: 240px;
    overflow: hidden;
  }
  .media img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.6s ease;
  }
  .card:hover .media img {
    transform: scale(1.08);
  }
  .badge {
    position: absolute;
    top: 16px;
    left: 16px;
    padding: 5px 12px;
    border-radius: 999px;
    font-size: 0.7rem;
    font-weight: 600;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: #fff;
    background: rgba(5, 6, 15, 0.82);
    border: 1px solid rgba(34, 211, 238, 0.6);
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.5);
    z-index: 2;
  }
  .content {
    padding: 22px 26px 26px;
    display: flex;
    flex-direction: column;
    flex: 1;
  }
  h3 {
    font-size: 1.35rem;
    margin-bottom: 14px;
  }
  .specs {
    margin-bottom: 20px;
    flex: 1;
  }
  .specs div {
    display: flex;
    justify-content: space-between;
    gap: 12px;
    padding: 9px 0;
    border-top: 1px solid var(--border);
    font-size: 0.9rem;
  }
  .specs span {
    color: var(--text-muted);
  }
  .specs strong {
    text-align: right;
    font-weight: 600;
  }
  .enquire {
    width: 100%;
    padding: 12px 20px;
    font-size: 0.92rem;
  }
  .enquire i {
    color: #25d366;
  }
  @media (max-width: 1000px) {
    grid-template-columns: repeat(2, 1fr);
  }
  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`;
const Cta = styled.div`
  margin-top: 90px;
  padding: 48px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  flex-wrap: wrap;
  background: linear-gradient(135deg, rgba(34, 211, 238, 0.1), rgba(139, 92, 246, 0.14), rgba(244, 114, 182, 0.1));
  h2 {
    font-size: clamp(1.7rem, 3.4vw, 2.5rem);
    margin-bottom: 8px;
  }
  p {
    color: var(--text-muted);
  }
  @media (max-width: 760px) {
    padding: 32px 22px;
    text-align: center;
    justify-content: center;
  }
`;
