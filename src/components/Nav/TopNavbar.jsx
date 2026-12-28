import React, { useEffect, useState } from "react";
import { NavLink, Link } from "react-router-dom";
import styled from "styled-components";
import Sidebar from "../Nav/Sidebar";
import Backdrop from "../Elements/Backdrop";
import ThemeToggle from "../Elements/ThemeToggle";
import AGC from "../../assets/img/AGC Logo.png";
import AGCLight from "../../assets/img/AGC Logo Light.png";

import { NAV_LINKS } from "./links";

export default function TopNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [sidebarOpen, toggleSidebar] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <Sidebar sidebarOpen={sidebarOpen} toggleSidebar={toggleSidebar} />
      {sidebarOpen && <Backdrop toggleSidebar={toggleSidebar} />}
      <Bar $scrolled={scrolled}>
        <Pill className="glass">
          <Brand to="/home">
            <img className="brand-logo logo-light" src={AGC} alt="Agastya Global Circuits logo" />
            <img className="brand-logo logo-dark" src={AGCLight} alt="" aria-hidden="true" />
            <span className="grad-text">
              <b>Agastya Global Circuits</b>
            </span>
          </Brand>
          <Links>
            {NAV_LINKS.map((l) => (
              <li key={l.to}>
                <NavLink to={l.to} activeClassName="active">
                  {l.label}
                </NavLink>
              </li>
            ))}
          </Links>
          <Right>
            <ThemeToggle />
            <Link to="/contact" className="btn btn-primary quote">
              Get a Quote
            </Link>
            <Burger type="button" aria-label="Open menu" onClick={() => toggleSidebar(!sidebarOpen)}>
              <span />
              <span />
              <span />
            </Burger>
          </Right>
        </Pill>
      </Bar>
    </>
  );
}

const Bar = styled.nav`
  position: fixed;
  top: ${(p) => (p.$scrolled ? "10px" : "20px")};
  left: 0;
  width: 100%;
  z-index: 999;
  padding: 0 18px;
  transition: top 0.3s ease;
`;
const Pill = styled.div`
  max-width: 1180px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  padding: 8px 12px 8px 20px;
  border-radius: 999px;
  background: var(--nav-bg);
`;
const Brand = styled(Link)`
  display: flex;
  align-items: center;
  gap: 12px;
  img {
    height: 42px;
    width: auto;
  }
  span {
    font-family: var(--font-display);
    font-weight: 500;
    font-size: 1.05rem;
    white-space: nowrap;
  }
  @media (max-width: 480px) {
    span {
      display: none;
    }
  }
`;
const Links = styled.ul`
  display: flex;
  gap: 6px;
  a {
    display: block;
    padding: 9px 18px;
    border-radius: 999px;
    font-size: 0.92rem;
    font-weight: 500;
    color: var(--text-muted);
    transition: all 0.25s ease;
  }
  a:hover {
    color: var(--text);
    background: var(--surface-strong);
  }
  a.active {
    color: var(--text);
    background: var(--surface-strong);
    box-shadow: inset 0 0 0 1px var(--border), 0 0 24px rgba(34, 211, 238, 0.18);
  }
  @media (max-width: 860px) {
    display: none;
  }
`;
const Right = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;
  .quote {
    padding: 10px 22px;
    font-size: 0.9rem;
  }
  @media (max-width: 860px) {
    .quote {
      display: none;
    }
  }
`;
const Burger = styled.button`
  display: none;
  flex-direction: column;
  gap: 5px;
  background: transparent;
  border: 0;
  padding: 10px;
  cursor: pointer;
  span {
    width: 22px;
    height: 2px;
    border-radius: 2px;
    background: var(--text);
  }
  @media (max-width: 860px) {
    display: flex;
  }
`;
