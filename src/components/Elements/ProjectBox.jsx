import React from "react";
import styled from "styled-components";

export default function ProjectBox({ img, title, text, action}) {
  return (
    <Wrapper>
      <ImgBtn className="aniamte pointer" onClick={action ? () => action() : null}>
        <img className="radius8" src={img} alt="project"></img>
      </ImgBtn>
      <h3 className="font20 extraBold">{title}</h3>
      <p className="font13">{text}</p>
    </Wrapper>
  );
}

const Wrapper = styled.div`
  width: 100%;
  margin-top: 30px;
  padding: 20px 20px 28px;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 18px;
  box-shadow: var(--card-shadow);
  transition: transform 0.35s, box-shadow 0.35s, border-color 0.35s;
  :hover {
    transform: translateY(-8px);
    border-color: var(--primary);
    box-shadow: var(--card-shadow-hover);
  }
  img {
    width: 100%;
    height: 220px;
    object-fit: cover;
    margin: 0 0 20px;
  }
  h3 {
    padding-bottom: 10px;
  }
  p {
    color: var(--text-muted);
    line-height: 1.5;
  }
`;
const ImgBtn = styled.button`
  background-color: transparent;
  border: 0px;
  outline: none;
  padding: 0px;
  margin: 0px;
  width: 100%;
  overflow: hidden;
  border-radius: 1rem;
  img {
    transition: transform 0.5s ease;
  }
  :hover > img {
    transform: scale(1.06);
  }
`;