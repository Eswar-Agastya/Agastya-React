import React from "react";
import styled from "styled-components";
import { Link } from "react-router-dom";
import { whatsappUrl } from "../../whatsapp";
import AGC from "../../assets/img/AGC Logo Light.png";

export default function Footer() {
  return (
    <Wrapper>
      <div className="container">
        <Top>
          <div className="brand">
            <div className="logo-row">
              <img src={AGC} alt="Agastya Global Circuits Logo" />
              <span>Agastya Global Circuits</span>
            </div>
            <p className="address">
              # No.9A, 1st Main, Vinayaka Layout,
              <br />
              Near IIHMR College, Hulimangala, Jigani Hobli,
              <br />
              Anekal Taluk, Bengaluru - 560105, Karnataka
            </p>
            <a href="mailto:contact@agastyaglobalcircuits.com" className="line">
              <i className="fas fa-envelope" /> contact@agastyaglobalcircuits.com
            </a>
            <a href="tel:+918555030517" className="line">
              <i className="fas fa-phone" /> +91 85550 30517
            </a>
            <div className="social">
              <a href={whatsappUrl("Hello Agastya Global Circuits, I'd like to enquire.")} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="wa">
                <i className="fab fa-whatsapp" />
              </a>
              <a href="https://facebook.com" aria-label="Facebook" target="_blank" rel="noopener noreferrer">
                <i className="fab fa-facebook-f" />
              </a>
              <a href="https://instagram.com" aria-label="Instagram" target="_blank" rel="noopener noreferrer">
                <i className="fab fa-instagram" />
              </a>
              <a href="https://linkedin.com" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer">
                <i className="fab fa-linkedin-in" />
              </a>
            </div>
          </div>
          <div className="cols">
            <div>
              <h4>Company</h4>
              <Link to="/home">Home</Link>
              <Link to="/services">Services</Link>
              <Link to="/contact">Contact</Link>
            </div>
            <div>
              <h4>Products</h4>
              <Link to="/products">Our Products</Link>
              <a href={whatsappUrl("Hello Agastya Global Circuits, I'd like a quote.")} target="_blank" rel="noopener noreferrer">
                Request a Quote
              </a>
            </div>
          </div>
        </Top>
        <Bottom>
          <p>&copy; {new Date().getFullYear()} Agastya Global Circuits Pvt Ltd. All rights reserved.</p>
          <span>
            <i className="fas fa-bolt" /> Powering tomorrow's circuits
          </span>
        </Bottom>
      </div>
    </Wrapper>
  );
}

const Wrapper = styled.footer`
  position: relative;
  margin-top: 40px;
  padding: 70px 0 28px;
  background: linear-gradient(180deg, transparent, rgba(5, 6, 15, 0.85));
  border-top: 1px solid var(--border);
  &::before {
    content: "";
    position: absolute;
    top: -1px;
    left: 10%;
    width: 80%;
    height: 2px;
    background: var(--grad);
    filter: blur(1px);
    box-shadow: 0 0 24px rgba(139, 92, 246, 0.8);
  }
  :root[data-theme="light"] & {
    background: linear-gradient(180deg, transparent, rgba(255, 255, 255, 0.7));
  }
`;
const Top = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 48px;
  flex-wrap: wrap;
  .brand {
    max-width: 380px;
    display: flex;
    flex-direction: column;
    gap: 14px;
  }
  .logo-row {
    display: flex;
    align-items: center;
    gap: 12px;
    img {
      height: 52px;
    }
    span {
      font-family: var(--font-display);
      font-weight: 600;
      font-size: 1.15rem;
    }
  }
  .address {
    color: var(--text-muted);
    font-size: 0.93rem;
  }
  .line {
    display: flex;
    align-items: center;
    gap: 12px;
    font-size: 0.93rem;
    &:hover {
      color: var(--primary);
    }
    i {
      width: 32px;
      height: 32px;
      display: grid;
      place-items: center;
      border-radius: 50%;
      background: var(--surface-strong);
      color: var(--primary);
      font-size: 0.8rem;
    }
  }
  .social {
    display: flex;
    gap: 10px;
    margin-top: 6px;
    a {
      width: 40px;
      height: 40px;
      display: grid;
      place-items: center;
      border-radius: 50%;
      background: var(--surface);
      border: 1px solid var(--border);
      transition: all 0.25s ease;
      &:hover {
        transform: translateY(-4px);
        background: var(--secondary);
        color: #fff;
        box-shadow: 0 8px 24px rgba(139, 92, 246, 0.5);
      }
      &.wa:hover {
        background: #25d366;
        box-shadow: 0 8px 24px rgba(37, 211, 102, 0.45);
      }
    }
  }
  .cols {
    display: flex;
    gap: 70px;
    flex-wrap: wrap;
    > div {
      display: flex;
      flex-direction: column;
      gap: 12px;
      min-width: 130px;
    }
    h4 {
      font-size: 0.78rem;
      letter-spacing: 0.18em;
      text-transform: uppercase;
      color: var(--primary);
      margin-bottom: 6px;
    }
    a {
      color: var(--text-muted);
      font-size: 0.95rem;
      transition: color 0.2s ease, transform 0.2s ease;
      &:hover {
        color: var(--text);
        transform: translateX(5px);
      }
    }
  }
`;
const Bottom = styled.div`
  margin-top: 50px;
  padding-top: 22px;
  border-top: 1px solid var(--border);
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 10px;
  color: var(--text-muted);
  font-size: 0.88rem;
  i {
    color: var(--primary);
    margin-right: 6px;
  }
`;
