import React from "react";
import styled from "styled-components";
// Components
// import ClientSlider from "../Elements/ClientSlider";
import ServiceBox from "../Elements/ServiceBox";
import FullButton from "../Buttons/FullButton";
// Assets
import AddImage1 from "../../assets/img/add/1.jpg";
import AddImage2 from "../../assets/img/add/2.jpg";
import AddImage3 from "../../assets/img/add/3.jpg";
import AddImage4 from "../../assets/img/add/4.jpg";
// import { Link } from "react-scroll";
import { Link } from 'react-router-dom';


export default function Services() {
  return (
    <Wrapper id="services">
      {/* <div className="lightBg" style={{ padding: "50px 0" }}>
        <div className="container">
          <ClientSlider />
        </div>
      </div> */}
      <div className="whiteBg" style={{ padding: "60px 0" }}>
        <div className="container">
          <HeaderInfo>
            <h1 className="font40 extraBold">Our Services</h1>
            <p className="font15" style={{ color: "var(--text-muted)", marginTop: "10px" }}>
              From the first schematic to the final shipped unit, everything under one roof.
            </p>
          </HeaderInfo>
          <ServiceBoxRow className="flex">
            <ServiceBoxWrapper>
              
              <ServiceBox
                icon="roller"
                title="Design Services"
                subtitle="Analog/Digital Circuit Design"
                subtitle1="Custom Circuit Design"
                subtitle2="PCB Design"
                subtitle3="Schematic Capture & Layout"
              />
           </ServiceBoxWrapper>
            <ServiceBoxWrapper>
              <ServiceBox
                icon="monitor"
                title="Electronics Development"
                subtitle="Embedded Systems Development"
                subtitle1="IoT Solutions"
                subtitle2="Firmware Development"
                subtitle3="Prototyping & Proof of Concept"
              />  
            </ServiceBoxWrapper>
            <ServiceBoxWrapper>
              <ServiceBox
                icon="browser"
                title="Manufacturing Services"
                subtitle="PCB Fabrication"
                subtitle1="PCB Assembly"
                subtitle2="Box Build"
                subtitle3="Contract Manufacturing"
              />
            </ServiceBoxWrapper>
            <ServiceBoxWrapper>
              <ServiceBox icon="printer" 
              title="Testing & Validation" 
              subtitle="Circuit Testing"
              subtitle1="Functional Testing"
              subtitle2="Reliability Validation" />
            </ServiceBoxWrapper>
          </ServiceBoxRow>
        </div>
        <div className="lightBg">
          <div className="container">
            <Advertising className="flexSpaceCenter">
              <AddLeft>
                <h4 className="font15 semiBold">About Us</h4>
                <h2 className="font40 extraBold">Engineering Excellence, Built to Last</h2>
                <p className="font12">
                Agastya Global Circuits is a leading provider of circuit design and manufacturing solutions,
                specializing in custom PCBs and testing services. We deliver high-quality,
                reliable electronics tailored to the needs of every industry we serve.
                </p>
                <ButtonsRow className="flexNullCenter" style={{ margin: "30px 0"}}>
                  <div style={{ width: "190px" }} >
                  <Link activeClass="active" style={{ padding: "10px 15px" }} to="contact" spy={true} smooth={true} offset={-80}>
                    <FullButton title="Contact Us" />
                    </Link>
                  </div>
                </ButtonsRow>
              </AddLeft>
              <AddRight>
                <AddRightInner>
                  <div className="flexNullCenter">
                    <AddImgWrapp1 className="flexCenter">
                      <img src={AddImage1} alt="office" />
                    </AddImgWrapp1>
                    <AddImgWrapp2>
                      <img src={AddImage2} alt="office" />
                    </AddImgWrapp2>
                  </div>
                  <div className="flexNullCenter">
                    <AddImgWrapp3>
                      <img src={AddImage3} alt="office" />
                    </AddImgWrapp3>
                    <AddImgWrapp4>
                      <img src={AddImage4} alt="office" />
                    </AddImgWrapp4>
                  </div>
                </AddRightInner>
              </AddRight>
            </Advertising>
          </div>
        </div>
      </div>
    </Wrapper>
  );
}

const Wrapper = styled.section`
  width: 100%;
  margin-top: 100px;
`;
const ServiceBoxRow = styled.div`
  @media (max-width: 860px) {
    flex-direction: column;
  }
`;
const ServiceBoxWrapper = styled.div`
  width: 22%;
  margin-right: 3%;
  padding: 30px 22px;
  margin-top: 50px;
  margin-bottom: 50px;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 18px;
  box-shadow: var(--card-shadow);
  transition: transform 0.35s, box-shadow 0.35s, border-color 0.35s;
  &:last-child {
    margin-right: 0;
  }
  &:hover {
    transform: translateY(-8px);
    border-color: var(--primary);
    box-shadow: var(--card-shadow-hover);
  }
  @media (max-width: 860px) {
    width: 100%;
    margin-right: 0;
    margin-top: 20px;
    margin-bottom: 20px;
    text-align: center;
  }
`;
const HeaderInfo = styled.div`
  @media (max-width: 860px) {
    text-align: center;
  }
`;
const Advertising = styled.div`
  margin: 60px 0;
  padding: 40px 0;
  position: relative;
  align-items: center;
  @media (max-width: 1160px) {
    padding: 100px 0 40px 0;
  }
  @media (max-width: 860px) {
    flex-direction: column;
    padding: 0 0 30px 0;
    margin: 80px 0 0px 0;
  }
`;
const ButtonsRow = styled.div`
  @media (max-width: 860px) {
    justify-content: space-between;
  }
`;
const AddLeft = styled.div`
  width: 50%;
  p {
    max-width: 475px;
  }
  @media (max-width: 860px) {
    width: 80%;
    order: 2;
    text-align: center;
    h2 {
      line-height: 3rem;
      margin: 15px 0;
    }
    p {
      margin: 0 auto;
    }
  }
`;
const AddRight = styled.div`
  width: 46%;
  @media (max-width: 860px) {
    width: 90%;
    order: 1;
    margin-bottom: 30px;
  }
`;
const AddRightInner = styled.div`
  width: 100%;
  display: grid;
  grid-template-columns: 1.15fr 1fr;
  grid-auto-rows: 110px;
  gap: 16px;
  > div {
    display: contents;
  }
  > div:nth-child(1) > div:nth-child(1) { grid-row: span 3; }
  > div:nth-child(1) > div:nth-child(2) { grid-row: span 2; }
  > div:nth-child(2) > div:nth-child(1) { grid-row: span 3; }
  > div:nth-child(2) > div:nth-child(2) { grid-row: span 2; }
  @media (max-width: 560px) {
    grid-auto-rows: 80px;
  }
  && img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
`;
const AddImgWrapp1 = styled.div`
  width: 100%;
  min-height: 0;
  margin: 0;
  img {
    width: 100%;
    height: auto;
    border-radius: 1rem;
    box-shadow: 0 2px 15px rgba(0, 0, 0, 0.3);
    -webkit-box-shadow: 0 2px 15px rgba(0, 0, 0, 0.3);
    -moz-box-shadow: 0 2px 15px rgba(0, 0, 0, 0.3);
  }
`;
const AddImgWrapp2 = styled.div`
  width: 100%;
  margin: 0;
  img {
    width: 100%;
    height: auto;
    border-radius: 1rem;
    box-shadow: 0 2px 15px rgba(0, 0, 0, 0.3);
    -webkit-box-shadow: 0 2px 15px rgba(0, 0, 0, 0.3);
    -moz-box-shadow: 0 2px 15px rgba(0, 0, 0, 0.3);
  }
`;
const AddImgWrapp3 = styled.div`
  width: 100%;
  margin: 0;
  img {
    width: 100%;
    height: auto;
    border-radius: 1rem;
    box-shadow: 0 2px 15px rgba(0, 0, 0, 0.3);
    -webkit-box-shadow: 0 2px 15px rgba(0, 0, 0, 0.3);
    -moz-box-shadow: 0 2px 15px rgba(0, 0, 0, 0.3);
  }
`;
const AddImgWrapp4 = styled.div`
  width: 100%;
  margin: 0;
  img {
    width: 100%;
    height: auto;
    border-radius: 1rem;
    box-shadow: 0 2px 15px rgba(0, 0, 0, 0.3);
    -webkit-box-shadow: 0 2px 15px rgba(0, 0, 0, 0.3);
    -moz-box-shadow: 0 2px 15px rgba(0, 0, 0, 0.3);
  }
`;