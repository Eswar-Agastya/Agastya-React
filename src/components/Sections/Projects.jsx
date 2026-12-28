import React, { useState } from "react";
import styled, { keyframes } from "styled-components";
import { Link } from "react-router-dom";
import { whatsappUrl } from "../../whatsapp";
// Assets
import ProductImg1 from "../../assets/img/projects/AC_DC121.png";
import ProductImg2 from "../../assets/img/projects/AC_DC12.png";
import ProductImg3 from "../../assets/img/projects/DC-DC1.png";
import ProductImg4 from "../../assets/img/projects/BLDC1.png";
import ProductImg5 from "../../assets/img/projects/DC-Motor-Controller1.png";
import ProductImg6 from "../../assets/img/projects/pcb.png";

const productData = [
  {
    img: ProductImg1,
    category: "Power Supplies",
    title: "AC - DC Converter",
    specs: [
      ["Voltage Range", "5V - 24V"],
      ["Output Power", "40W - 100W"],
    ],
  },
  {
    img: ProductImg2,
    category: "Power Supplies",
    title: "AC - DC Converter",
    specs: [
      ["Voltage Range", "12V - 54V"],
      ["Output Power", "500W"],
    ],
  },
  {
    img: ProductImg3,
    category: "Power Supplies",
    title: "DC - DC Converter",
    specs: [
      ["Input Voltage", "36V - 120V"],
      ["Output", "5V - 72V & up to 10A"],
    ],
  },
  {
    img: ProductImg4,
    category: "Motor Control",
    title: "BLDC Fan Controller",
    specs: [
      ["Input AC Range", "190V - 260V"],
      ["Output DC Power", "35W"],
    ],
  },
  {
    img: ProductImg5,
    category: "Motor Control",
    title: "DC Motor Controller",
    specs: [
      ["Input Voltage", "12V - 16V"],
      ["Output Power", "50W - 250W"],
    ],
  },
  {
    img: ProductImg6,
    category: "PCB",
    title: "PCB Fabrication",
    specs: [["Multilayer PCBs", "up to 40 layers"]],
  },
];

const categories = ["All", "Power Supplies", "Motor Control", "PCB"];

export default function Products() {
  const [active, setActive] = useState("All");
  const visible = productData.filter((p) => active === "All" || p.category === active);

  return (
    <Wrapper id="products">
      <Hero>
        <Eyebrow>Agastya Global Circuits</Eyebrow>
        <h1>
          Our <span>Products</span>
        </h1>
        <p>
          Reliable power electronics and precision-built PCBs, engineered for
          automotive, industrial and defence applications.
        </p>
        <Stats>
          <div>
            <strong>{productData.length}</strong>
            <span>Product lines</span>
          </div>
          <div>
            <strong>40</strong>
            <span>Max PCB layers</span>
          </div>
          <div>
            <strong>500W</strong>
            <span>Max output power</span>
          </div>
        </Stats>
      </Hero>

      <Container>
        <Filters role="tablist">
          {categories.map((c) => (
            <Chip
              key={c}
              type="button"
              role="tab"
              aria-selected={active === c}
              $active={active === c}
              onClick={() => setActive(c)}
            >
              {c}
            </Chip>
          ))}
        </Filters>

        <ProductGrid>
          {visible.map((product) => (
            <ProductCard key={product.title + product.specs[0][1]}>
              <ImageWrapper>
                <Badge>{product.category}</Badge>
                <img src={product.img} alt={product.title} />
              </ImageWrapper>
              <CardContent>
                <h3>{product.title}</h3>
                <Specs>
                  {product.specs.map(([label, value]) => (
                    <div key={label}>
                      <span>{label}</span>
                      <strong>{value}</strong>
                    </div>
                  ))}
                </Specs>
                <Enquire
                  as="a"
                  href={whatsappUrl(
                    `Hello Agastya Global Circuits, I'd like to enquire about: ${product.title} (${product.specs
                      .map(([l, v]) => `${l}: ${v}`)
                      .join(", ")})`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Enquire on WhatsApp <i className="fab fa-whatsapp" />
                </Enquire>
              </CardContent>
            </ProductCard>
          ))}
        </ProductGrid>

        <Cta>
          <div>
            <h2>Need a custom design?</h2>
            <p>Tell us your requirements and our engineers will build it for you.</p>
          </div>
          <CtaLink to="/contact">Talk to our team</CtaLink>
        </Cta>
      </Container>
    </Wrapper>
  );
}

const float = keyframes`
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-8px); }
`;

const Wrapper = styled.section`
  padding: 100px 0 80px;
  min-height: 100vh;
`;

const Hero = styled.div`
  text-align: center;
  max-width: 760px;
  margin: 0 auto 50px;
  padding: 40px 20px 0;
  h1 {
    font-size: 3.2rem;
    font-weight: 800;
    line-height: 1.15;
    margin: 12px 0 16px;
    span {
      background: linear-gradient(90deg, var(--primary), #1e90ff);
      -webkit-background-clip: text;
      background-clip: text;
      color: transparent;
    }
  }
  p {
    color: var(--text-muted);
    font-size: 1.1rem;
    line-height: 1.6;
  }
  @media (max-width: 600px) {
    h1 {
      font-size: 2.2rem;
    }
  }
`;

const Eyebrow = styled.span`
  display: inline-block;
  padding: 6px 16px;
  border-radius: 30px;
  font-size: 0.8rem;
  font-weight: 600;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  color: var(--primary);
  border: 1px solid var(--border);
  background: var(--surface);
`;

const Stats = styled.div`
  display: flex;
  justify-content: center;
  gap: 40px;
  margin-top: 36px;
  flex-wrap: wrap;
  div {
    display: flex;
    flex-direction: column;
  }
  strong {
    font-size: 1.9rem;
    color: var(--primary);
  }
  span {
    font-size: 0.85rem;
    color: var(--text-muted);
  }
`;

const Container = styled.div`
  width: 88%;
  max-width: 1200px;
  margin: 0 auto;
`;

const Filters = styled.div`
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 44px;
`;

const Chip = styled.button`
  padding: 10px 22px;
  border-radius: 30px;
  font-family: inherit;
  font-weight: 600;
  font-size: 0.95rem;
  cursor: pointer;
  border: 1px solid ${(p) => (p.$active ? "var(--primary)" : "var(--border)")};
  background: ${(p) => (p.$active ? "var(--primary)" : "var(--surface)")};
  color: ${(p) => (p.$active ? "#fff" : "var(--text)")};
  box-shadow: ${(p) => (p.$active ? "0 6px 18px rgba(118, 32, 255, 0.3)" : "none")};
  :hover {
    border-color: var(--primary);
    transform: translateY(-2px);
  }
`;

const ProductGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 28px;
`;

const ProductCard = styled.article`
  display: flex;
  flex-direction: column;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 18px;
  overflow: hidden;
  box-shadow: var(--card-shadow);
  transition: transform 0.35s, box-shadow 0.35s, border-color 0.35s;
  &:hover {
    transform: translateY(-8px);
    border-color: var(--primary);
    box-shadow: var(--card-shadow-hover);
  }
  &:hover img {
    transform: scale(1.06);
  }
`;

const ImageWrapper = styled.div`
  position: relative;
  height: 240px;
  overflow: hidden;
  background: radial-gradient(circle at 50% 40%, var(--bg-alt), transparent 70%);
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
    transition: transform 0.5s ease;
  }
`;

const Badge = styled.span`
  position: absolute;
  top: 14px;
  left: 14px;
  z-index: 2;
  padding: 5px 12px;
  border-radius: 20px;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.5px;
  color: #fff;
  background: linear-gradient(90deg, var(--primary), #1e90ff);
  box-shadow: 0 4px 12px rgba(30, 100, 255, 0.35);
  animation: ${float} 4s ease-in-out infinite;
`;

const CardContent = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  padding: 22px;
  h3 {
    font-size: 1.35rem;
    font-weight: 700;
    margin-bottom: 14px;
    color: var(--text);
  }
`;

const Specs = styled.div`
  flex: 1;
  margin-bottom: 18px;
  div {
    display: flex;
    justify-content: space-between;
    gap: 12px;
    padding: 9px 0;
    border-bottom: 1px dashed var(--border);
    font-size: 0.95rem;
  }
  span {
    color: var(--text-muted);
  }
  strong {
    color: var(--text);
    font-weight: 600;
    text-align: right;
  }
`;

const Enquire = styled(Link)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 11px 16px;
  border-radius: 12px;
  font-weight: 600;
  color: var(--primary);
  border: 1px solid var(--primary);
  i {
    transition: transform 0.3s;
  }
  &:hover {
    background: var(--primary);
    color: #fff;
  }
  &:hover i {
    transform: translateX(4px);
  }
`;

const Cta = styled.div`
  margin-top: 70px;
  padding: 36px 40px;
  border-radius: 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  flex-wrap: wrap;
  color: #fff;
  background: linear-gradient(120deg, #3b0ea8, var(--primary) 55%, #1e90ff);
  box-shadow: var(--card-shadow-hover);
  h2 {
    font-size: 1.7rem;
    font-weight: 800;
    margin-bottom: 6px;
  }
  p {
    opacity: 0.9;
  }
  @media (max-width: 700px) {
    text-align: center;
    justify-content: center;
  }
`;

const CtaLink = styled(Link)`
  padding: 14px 28px;
  border-radius: 12px;
  font-weight: 700;
  background: #fff;
  color: #3b0ea8;
  &:hover {
    color: #3b0ea8;
    transform: translateY(-2px);
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.25);
  }
`;
