import React from "react";
import styled from "styled-components";
// Assets
import RollerIcon from "../../assets/svg/Services/RollerIcon";
import MonitorIcon from "../../assets/svg/Services/MonitorIcon";
import BrowserIcon from "../../assets/svg/Services/BrowserIcon";
import PrinterIcon from "../../assets/svg/Services/PrinterIcon";
import CircuitIcon from "../../assets/svg/Services/Circuit";


export default function ServiceBox({icon, title, subtitle, subtitle1,subtitle2,subtitle3}) {
  let getIcon;

  switch (icon) {
    case "roller":
      getIcon = <CircuitIcon />;
      break;
    case "monitor":
      getIcon = <MonitorIcon />;
      break;
    case "browser":
      getIcon = <BrowserIcon />;
      break;
    case "printer":
      getIcon = <PrinterIcon />;
      break;
    default:
      getIcon = <RollerIcon />;
      break;
  }


  return (
    <Wrapper className="flex flexColumn">
      <IconStyle>{getIcon}</IconStyle>
      <TitleStyle className="font20 extraBold">{title}</TitleStyle>
      <SubtitleStyle className="font13">{subtitle}</SubtitleStyle>
      <SubtitleStyle className="font13">{subtitle1}</SubtitleStyle>
      <SubtitleStyle className="font13">{subtitle2}</SubtitleStyle>
      <SubtitleStyle className="font13">{subtitle3}</SubtitleStyle>
    </Wrapper>
  );
}

const Wrapper = styled.div`
  width: 100%;
`;
const IconStyle = styled.div`
  @media (max-width: 860px) {
    margin: 0 auto;
  }
`;
const TitleStyle = styled.h2`
  width: 100%;
  max-width: 300px;
  margin: 0 auto;
  padding: 20px 0 16px;
  color: var(--text);
  @media (max-width: 860px) {
    padding: 16px 0;
  }
`;
const SubtitleStyle = styled.p`
  width: 100%;
  max-width: 300px;
  margin: 0 auto;
  color: var(--text-muted);
  line-height: 1.8;
  :empty {
    display: none;
  }
  ::before {
    content: "✓ ";
    color: var(--primary);
    font-weight: 700;
  }
`;