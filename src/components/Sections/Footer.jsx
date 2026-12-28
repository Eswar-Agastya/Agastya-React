import React, { useEffect, useState } from "react";
import styled from "styled-components";
import { Link } from "react-router-dom";
import { whatsappUrl } from "../../whatsapp";
import AGC from "../../assets/img/AGC Logo Light.png";
import '@fortawesome/fontawesome-free/css/all.min.css'; // Font Awesome CSS

export default function Contact() {
  const [y, setY] = useState(window.scrollY);

  useEffect(() => {
    window.addEventListener("scroll", () => setY(window.scrollY));
    return () => {
      window.removeEventListener("scroll", () => setY(window.scrollY));
    };
  }, [y]);

  const getCurrentYear = () => {
    return new Date().getFullYear();
  };

  return (
    <Wrapper>
      <svg className="footer-circuit" viewBox="0 0 1200 300" preserveAspectRatio="none" aria-hidden="true">
        {CIRCUIT_PATHS.map((d, i) => (
          <g key={i}>
            <path d={d} className="trace" />
            <path d={d} className="current" pathLength="1000" style={{ animationDelay: `${i * 0.9}s` }} />
          </g>
        ))}
      </svg>
      <Footer>
        <div className="footer-main">
          <div className="footer-left">
            <div className="footer-logo-row">
              <img src={AGC} alt="Agastya Global Circuits Logo" className="footer-logo" />
              <span className="footer-company">Agastya Global Circuits</span>
            </div>
            <div className="footer-address">
              # No.9A, 1st Main, Vinayaka Layout,<br />
              Near IIHMR College, Hulimangala, Jigani Hobli,<br />
              Anekal Taluk, Bengaluru – 560105, Karnataka
            </div>
            <div className="footer-contact-row">
              <a href="mailto:contact@agastyaglobalcircuits.com" className="footer-contact">
                <i className="fas fa-envelope"></i> contact@agastyaglobalcircuits.com
              </a>
              <a href="tel:+918555030517" className="footer-contact">
                <i className="fas fa-phone"></i> +91 85550 30517
              </a>
            </div>
            <div className="footer-social-row">
              <a href={whatsappUrl("Hello Agastya Global Circuits, I'd like to enquire.")} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><i className="fab fa-whatsapp"></i></a>
              <a href="#" aria-label="Facebook"><i className="fab fa-facebook-f"></i></a>
              <a href="#" aria-label="Instagram"><i className="fab fa-instagram"></i></a>
              <a href="#" aria-label="LinkedIn"><i className="fab fa-linkedin-in"></i></a>
            </div>
          </div>
          <div className="footer-links">
            <div className="footer-links-col">
              <div className="footer-links-title">COMPANY</div>
              <Link to="/home">Home</Link>
              <Link to="/services">Services</Link>          
              <Link to="/contact">Contact</Link>
            </div>
            <div className="footer-links-col">
              <div className="footer-links-title">PRODUCTS</div>
              <Link to="/products">Our Products</Link>
              <a href={whatsappUrl("Hello Agastya Global Circuits, I'd like a quote.")} target="_blank" rel="noopener noreferrer">Request a Quote</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {getCurrentYear()} Agastya Global Circuits Pvt Ltd. All rights reserved.</p>
        </div>
      </Footer>

    </Wrapper>
  );
}
const CIRCUIT_PATHS = [
  "M0 40 H180 L220 80 H420 L460 40 H700 L740 80 H1000 L1040 40 H1200",
  "M0 120 H120 L160 160 H380 L420 120 H640 L680 160 H900 L940 120 H1200",
  "M0 200 H260 L300 240 H520 L560 200 H820 L860 240 H1100 L1140 200 H1200",
  "M0 270 H200 L240 250 H480 L520 270 H760 L800 250 H1040 L1080 270 H1200",
  "M300 0 V60 L330 90 V180 L300 210 V300",
  "M900 0 V50 L870 80 V190 L900 220 V300",
];

// Styled Components
const Wrapper = styled.div`
  overflow: hidden;
  .footer-circuit {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
  }
  .footer-circuit path {
    fill: none;
    vector-effect: non-scaling-stroke;
    stroke-linejoin: round;
  }
  .footer-circuit .trace {
    stroke: rgba(120, 160, 255, 0.18);
    stroke-width: 1.5;
  }
  .footer-circuit .current {
    stroke: #4da3ff;
    stroke-width: 2.5;
    stroke-linecap: round;
    stroke-dasharray: 70 1000;
    stroke-dashoffset: 1070;
    filter: drop-shadow(0 0 4px #4da3ff);
    animation: footerFlow 5s linear infinite;
  }
  @keyframes footerFlow {
    to { stroke-dashoffset: -70; }
  }
  @media (prefers-reduced-motion: reduce) {
    .footer-circuit .current { animation: none; opacity: 0; }
  }
  > footer { position: relative; z-index: 1; }
  width: 100%;
  background: var(--footer-bg);
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  border-top: 3px solid transparent;
  border-image: linear-gradient(90deg, #ff8a00, #3b82f6, #7620ff) 1;
`;

const Footer = styled.footer`
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 56px 24px 20px 24px;
  display: flex;
  flex-direction: column;
  gap: 32px;
  background: transparent;

  .footer-main {
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    gap: 32px;
    flex-wrap: wrap;
  }
  .footer-left {
    min-width: 260px;
    max-width: 340px;
    display: flex;
    flex-direction: column;
    gap: 18px;
  }
  .footer-logo-row {
    display: flex;
    align-items: center;
    gap: 12px;
    font-size: 1.2rem;
    font-weight: 700;
    color: #fff;
  }
  .footer-logo {
    width: 84px;
    height: 64px;
    object-fit: contain;
    background: transparent;
    filter: none !important;
    transition: transform 0.3s;
  }
  .footer-logo:hover {
    transform: scale(1.06);
  }
  .footer-company {
    font-size: 1.1rem;
    font-weight: 600;
    color: #fff;
  }
  .footer-address {
    font-size: 0.95rem;
    color: #f5f5f5;
    line-height: 1.5;
  }
  .footer-contact-row {
    display: flex;
    flex-direction: column;
    gap: 4px;
    font-size: 1rem;
    color: #fff;
    font-weight: 600;
  }
  .footer-contact {
    display: flex;
    align-items: center;
    gap: 10px;
    color: #fff;
    text-decoration: none;
    font-weight: 500;
    font-size: 0.95rem;
    transition: color 0.2s;
  }
  .footer-contact i {
    width: 30px;
    height: 30px;
    border-radius: 50%;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 0.8rem;
    background: rgba(255, 255, 255, 0.1);
    color: #ff9a2e;
  }
  .footer-contact:hover {
    color: #7fb4ff;
  }
  .footer-social-row {
    display: flex;
    gap: 10px;
    margin-top: 8px;
  }
  .footer-social-row a {
    width: 38px;
    height: 38px;
    border-radius: 50%;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    color: #fff;
    font-size: 1.05rem;
    background: rgba(255, 255, 255, 0.1);
    border: 1px solid rgba(255, 255, 255, 0.15);
    transition: transform 0.2s, background 0.2s;
  }
  .footer-social-row a:hover {
    background: #3b82f6;
    transform: translateY(-3px);
  }
  .footer-social-row a[aria-label="WhatsApp"]:hover {
    background: #25d366;
  }
  .footer-links {
    display: flex;
    gap: 48px;
    flex-wrap: wrap;
  }
  .footer-links-col {
    min-width: 120px;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .footer-links-title {
    font-size: 1rem;
    font-weight: 600;
    color: #fff;
    letter-spacing: 1.5px;
    margin-bottom: 8px;
    padding-bottom: 8px;
    border-bottom: 2px solid #ff9a2e;
    width: fit-content;
  }
  .footer-links-col a {
    color: #d5d9e8;
    text-decoration: none;
    font-size: 0.95rem;
    transition: color 0.2s, transform 0.2s;
  }
  .footer-links-col a:hover {
    color: #fff;
    transform: translateX(4px);
  }
  .footer-bottom {
    width: 100%;
    text-align: center;
    font-size: 0.95rem;
    color: #e0e0e0;
    border-top: 1px solid rgba(255, 255, 255, 0.2);
    padding-top: 16px;
    margin-top: 16px;
  }
`;
