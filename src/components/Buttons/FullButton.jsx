import React from "react";
import styled from "styled-components";

export default function FullButton({ title, action, border }) {
  return (
    <Wrapper
      className="animate pointer radius8"
      onClick={action ? () => action() : null}
      border={border}
    >
      {title}
    </Wrapper>
  );
}

const Wrapper = styled.button`
  border: 1px solid ${(props) => (props.border ? "var(--text-muted)" : "var(--primary)")};
  background-color: ${(props) => (props.border ? "transparent" : "var(--primary)")};
  width: 100%;
  padding: 15px;
  outline: none;
  font-weight: 600;
  color: ${(props) => (props.border ? "var(--text-muted)" : "#fff")};
  box-shadow: ${(props) => (props.border ? "none" : "0 6px 18px rgba(118, 32, 255, 0.3)")};
  :hover {
    background-color: ${(props) => (props.border ? "transparent" : "var(--primary-hover)")};
    border: 1px solid var(--primary);
    color: ${(props) => (props.border ? "var(--primary)" : "#fff")};
    transform: translateY(-2px);
  }
`;

