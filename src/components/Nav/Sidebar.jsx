import React from "react";
import styled from "styled-components";
import { NavLink } from "react-router-dom";
import CloseIcon from "../../assets/svg/CloseIcon";
import AGC from "../../assets/img/AGC Logo Light.png";
import { NAV_LINKS } from "./links";

export default function Sidebar({ sidebarOpen, toggleSidebar }) {
  const close = () => toggleSidebar(false);
  return (
    <Wrapper $open={sidebarOpen} aria-hidden={!sidebarOpen}>
      <Head>
        <img src={AGC} alt="Agastya Global Circuits logo" />
        <CloseBtn type="button" aria-label="Close menu" onClick={close}>
          <CloseIcon />
        </CloseBtn>
      </Head>
      <ul>
        {NAV_LINKS.map((l, i) => (
          <li key={l.to} style={{ transitionDelay: `${i * 60}ms` }}>
            <NavLink to={l.to} activeClassName="active" onClick={close}>
              <small>0{i + 1}</small>
              {l.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </Wrapper>
  );
}

const Wrapper = styled.nav`
  position: fixed;
  top: 0;
  right: 0;
  width: min(380px, 100%);
  height: 100vh;
  z-index: 9999;
  padding: 24px 32px;
  background: rgba(8, 10, 24, 0.92);
  backdrop-filter: blur(24px);
  -webkit-backdrop-filter: blur(24px);
  border-left: 1px solid var(--border);
  transform: translateX(${(p) => (p.$open ? "0" : "105%")});
  transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
  ul {
    margin-top: 40px;
  }
  li {
    margin: 6px 0;
    opacity: ${(p) => (p.$open ? 1 : 0)};
    transform: translateX(${(p) => (p.$open ? "0" : "30px")});
    transition: opacity 0.4s ease, transform 0.4s ease;
  }
  a {
    display: flex;
    align-items: baseline;
    gap: 14px;
    padding: 14px 0;
    font-family: var(--font-display);
    font-size: 2rem;
    font-weight: 600;
    color: #aeb4d8;
    border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  }
  a small {
    font-size: 0.8rem;
    color: var(--primary);
  }
  a.active,
  a:hover {
    color: #fff;
  }
`;
const Head = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  img {
    height: 44px;
  }
`;
const CloseBtn = styled.button`
  border: 0;
  background: transparent;
  padding: 10px;
  cursor: pointer;
`;
