import React, { useEffect, useState } from "react";
import { Link } from 'react-router-dom';

import styled from "styled-components";
//import { Link } from "react-scroll";
// Components
import Sidebar from "../Nav/Sidebar";
import Backdrop from "../Elements/Backdrop";
// Assets
//import LogoIcon from "../../assets/svg/Logo";
import BurgerIcon from "../../assets/svg/BurgerIcon";
import AGC from "../../assets/img/AGC Logo.png";
import AGCLight from "../../assets/img/AGC Logo Light.png";
import ThemeToggle from "../Elements/ThemeToggle";

export default function TopNavbar() {
  const [y, setY] = useState(window.scrollY);
  const [sidebarOpen, toggleSidebar] = useState(false);

  useEffect(() => {
    window.addEventListener("scroll", () => setY(window.scrollY));
    return () => {
      window.removeEventListener("scroll", () => setY(window.scrollY));
    };
  }, [y]);


  return (
    <>
      <Sidebar sidebarOpen={sidebarOpen} toggleSidebar={toggleSidebar} />
      {sidebarOpen && <Backdrop toggleSidebar={toggleSidebar} />}
      <Wrapper className="flexCenter animate whiteBg" style={y > 100 ? { height: "60px" } : { height: "80px" }}>
        <NavInner className="container flexSpaceCenter">
          <Link className="pointer flexNullCenter" to="home" smooth={true}img={AGC}>
            <img className="brand-logo logo-light" src={AGC} alt="Agastya Global Circuits logo" style={y > 100 ? { height: "60px" } : { height: "80px" }}/>
            <img className="brand-logo logo-dark" src={AGCLight} alt="" aria-hidden="true" style={y > 100 ? { height: "60px" } : { height: "80px" }}/>
            <h1 style={{ marginLeft: "15px" } } className="rainbow-text font20 extraBold">
            Agastya Global Circuits
            </h1>
          </Link>
          <MobileControls>
            <ThemeToggle />
            <BurderWrapper className="pointer" aria-label="Open menu" onClick={() => toggleSidebar(!sidebarOpen)}>
              <BurgerIcon />
            </BurderWrapper>
          </MobileControls>
          <UlWrapperRight className="flexNullCenter">
            <li className="semiBold font15 pointer">
              <Link activeClass="active" style={{ padding: "10px 15px" }} to="home" spy={true} smooth={true} offset={-80}>
                Home
              </Link>
            </li>
            <li className="semiBold font15 pointer">
              <Link activeClass="active" style={{ padding: "10px 15px" }} to="services" spy={true} smooth={true} offset={-80}>
                Services
              </Link>
            </li>
            <li className="semiBold font15 pointer">
              <Link activeClass="active" style={{ padding: "10px 15px" }} to="products" spy={true} smooth={true} offset={-80}>
                Products
              </Link>
            </li>
            <li className="semiBold font15 pointer">
              <Link activeClass="active" style={{ padding: "10px 15px" }} to="contact" spy={true} smooth={true} offset={-80}>
                Contact
              </Link>
            </li>
            <li style={{ marginLeft: "15px" }}>
              <ThemeToggle />
            </li>
                      
          </UlWrapperRight>
        </NavInner>
      </Wrapper>
    </>
  );
}

const Wrapper = styled.nav`
  width: 100%;
  position: fixed;
  top: 0;
  left: 0;
  z-index: 999;
  background-color: var(--nav-bg) !important;
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--border);
  box-shadow: 0 2px 16px rgba(0, 0, 0, 0.06);
`;
const NavInner = styled.div`
  position: relative;
  height: 100%;
`
const MobileControls = styled.div`
  display: none;
  align-items: center;
  height: 100%;
  @media (max-width: 760px) {
    display: flex;
  }
`;
const BurderWrapper = styled.button`
  outline: none;
  border: 0px;
  background-color: transparent;
  color: var(--text);
  height: 100%;
  padding: 0 15px;
  display: block;
`;
// const UlWrapper = styled.ul`
//   display: flex;
//   @media (max-width: 760px) {
//     display: none;
//   }
// `;
const UlWrapperRight = styled.ul`
  display: flex;
  align-items: center;
  li a {
    border-radius: 8px;
    transition: color 0.2s ease, background-color 0.2s ease;
  }
  li a:hover {
    background-color: var(--bg-alt);
  }
  @media (max-width: 760px) {
    display: none;
  }
`;


