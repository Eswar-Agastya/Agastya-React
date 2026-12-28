import React, { useState } from "react";
import styled from "styled-components";
import { toast, ToastContainer } from "react-toastify";
import { whatsappUrl } from "../../whatsapp";
import "react-toastify/dist/ReactToastify.css";

const EMPTY = { fname: "", email: "", mobile: "", message: "" };

const INFO = [
  { icon: "fa-location-dot", label: "Visit us", value: "No.9A, 1st Main, Vinayaka Layout, Near IIHMR College, Hulimangala, Jigani Hobli, Anekal Taluk, Bengaluru - 560105, Karnataka" },
  { icon: "fa-envelope", label: "Email", value: "contact@agastyaglobalcircuits.com", href: "mailto:contact@agastyaglobalcircuits.com" },
  { icon: "fa-phone", label: "Call", value: "+91 85550 30517", href: "tel:+918555030517" },
];

export default function Contact() {
  const [formData, setFormData] = useState(EMPTY);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const { fname, email, mobile, message } = formData;
    const text =
      `*New enquiry from Agastya website*\n\n` +
      `*Name:* ${fname}\n` +
      `*Email:* ${email}\n` +
      `*Mobile:* ${mobile}\n` +
      `*Message:* ${message}`;
    const win = window.open(whatsappUrl(text), "_blank", "noopener,noreferrer");
    if (!win) {
      window.location.href = whatsappUrl(text);
    }
    toast.success("Opening WhatsApp - please press Send to deliver your enquiry.", { autoClose: 8000, hideProgressBar: false });
    setFormData(EMPTY);
  };

  return (
    <Wrapper id="contact">
      <ToastContainer autoClose={5000} hideProgressBar={false} theme="dark" />
      <div className="container">
        <div className="section-head" data-reveal="0">
          <span className="eyebrow">Contact</span>
          <h1>
            Let's <span className="grad-text">get in touch</span>
          </h1>
          <p>Tell us about your project, specification or quantity. Our engineers will reply with next steps quickly.</p>
        </div>

        <Layout>
          <Info data-reveal="0">
            {INFO.map((i) => {
              const Tag = i.href ? "a" : "div";
              return (
                <Tag key={i.label} className="item glass" href={i.href}>
                  <span className="ico">
                    <i className={`fas ${i.icon}`} />
                  </span>
                  <div>
                    <small>{i.label}</small>
                    <p>{i.value}</p>
                  </div>
                </Tag>
              );
            })}
            <a
              className="btn btn-ghost wa"
              href={whatsappUrl("Hello Agastya Global Circuits, I'd like to enquire.")}
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fab fa-whatsapp" /> Chat on WhatsApp
            </a>
          </Info>

          <Form className="glass" onSubmit={handleSubmit} data-reveal="1">
            <Field>
              <input type="text" id="fname" name="fname" required placeholder=" " value={formData.fname} onChange={handleChange} />
              <label htmlFor="fname">First name</label>
            </Field>
            <Field>
              <input type="email" id="email" name="email" required placeholder=" " value={formData.email} onChange={handleChange} />
              <label htmlFor="email">Email</label>
            </Field>
            <Field>
              <input type="tel" id="mobile" name="mobile" required placeholder=" " value={formData.mobile} onChange={handleChange} />
              <label htmlFor="mobile">Mobile number</label>
            </Field>
            <Field>
              <textarea rows="5" id="message" name="message" required placeholder=" " value={formData.message} onChange={handleChange} />
              <label htmlFor="message">Message</label>
            </Field>
            <button type="submit" className="btn btn-primary">
              Send Message <i className="fas fa-paper-plane" />
            </button>
          </Form>
        </Layout>
      </div>
    </Wrapper>
  );
}

const Wrapper = styled.section`
  width: 100%;
  padding: 150px 0 110px;
  min-height: 100vh;
  .section-head h1 {
    font-size: clamp(2.6rem, 6vw, 4.4rem);
    font-weight: 700;
    line-height: 1.05;
    margin: 16px 0 14px;
  }
`;
const Layout = styled.div`
  display: grid;
  grid-template-columns: 0.85fr 1.15fr;
  gap: 30px;
  align-items: start;
  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;
const Info = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  .item {
    display: flex;
    gap: 18px;
    align-items: flex-start;
    padding: 22px 24px;
    transition: transform 0.25s ease, border-color 0.25s ease;
  }
  a.item:hover {
    transform: translateX(6px);
    border-color: var(--primary);
  }
  .ico {
    flex-shrink: 0;
    display: grid;
    place-items: center;
    width: 46px;
    height: 46px;
    border-radius: 14px;
    background: var(--grad);
    color: #05060f;
  }
  small {
    font-size: 0.72rem;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--primary);
    font-weight: 600;
  }
  p {
    margin-top: 2px;
    word-break: break-word;
    font-size: 0.97rem;
  }
  .wa i {
    color: #25d366;
  }
`;
const Form = styled.form`
  padding: 38px;
  display: flex;
  flex-direction: column;
  gap: 22px;
  box-shadow: var(--glow), var(--card-shadow);
  .btn {
    align-self: flex-start;
  }
  @media (max-width: 560px) {
    padding: 24px 20px;
    .btn {
      align-self: stretch;
    }
  }
`;
const Field = styled.div`
  position: relative;
  input,
  textarea {
    width: 100%;
    padding: 22px 18px 10px;
    font-size: 1rem;
    border-radius: 16px;
    border: 1px solid var(--border);
    background: var(--surface);
    outline: none;
    resize: vertical;
    transition: border-color 0.25s ease, box-shadow 0.25s ease;
  }
  input:focus,
  textarea:focus {
    border-color: var(--primary);
    box-shadow: 0 0 0 4px rgba(34, 211, 238, 0.14);
  }
  label {
    position: absolute;
    left: 18px;
    top: 16px;
    color: var(--text-muted);
    pointer-events: none;
    transition: all 0.2s ease;
  }
  input:focus + label,
  input:not(:placeholder-shown) + label,
  textarea:focus + label,
  textarea:not(:placeholder-shown) + label {
    top: 6px;
    font-size: 0.7rem;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--primary);
  }
`;
