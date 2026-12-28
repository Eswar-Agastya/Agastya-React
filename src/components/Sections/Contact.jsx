import React, { useState } from "react";
import styled from "styled-components";
import { toast, ToastContainer } from "react-toastify";
import { whatsappUrl } from "../../whatsapp";
import "react-toastify/dist/ReactToastify.css";
// Assets
import ContactImg1 from "../../assets/img/contact-1.jpg";
import ContactImg2 from "../../assets/img/contact-2.jpg";
import ContactImg3 from "../../assets/img/contact-3.jpg";
import ContactImg4 from "../../assets/img/contact-4.jpg";

export default function Contact() {
  const [formData, setFormData] = useState({
    fname: "",
    email: "",
    mobile: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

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
    setFormData({
      fname: "",
      email: "",
      mobile: "",
      message: ""
    });
  };

  return (
    <Wrapper id="contact">
      <ToastContainer autoClose={5000} hideProgressBar={false} />
      <div className="lightBg">
        <div className="container">
          <HeaderInfo>
            <h1 className="font40 extraBold">Let's get in touch</h1>
          </HeaderInfo>
          <Advertising className="flexSpaceCenter">
            <AddLeft>
              <Form onSubmit={handleSubmit}>
                <label className="font13 flex">First name</label>
                <input type="text" id="fname" name="fname" required className="font20 extraBold" value={formData.fname} onChange={handleChange} />
                <label className="font13 flex">Email</label>
                <input type="email" id="email" name="email" required className="font20 extraBold" value={formData.email} onChange={handleChange} />
                <label className="font13 flex">Mobile Number</label>
                <input type="tel" id="mobile" name="mobile" required className="font20 extraBold" value={formData.mobile} onChange={handleChange} />
                <label className="font13 flex">Message</label>
                <textarea rows="4" cols="50" type="text" id="message" name="message" required className="font20 extraBold" value={formData.message} onChange={handleChange} />
                <SubmitWrapper className="flex">
                  <ButtonWrapper>
                    <ButtonInput type="submit" value="Send Message" />
                  </ButtonWrapper>
                </SubmitWrapper>
              </Form>
            </AddLeft>
            <AddRight>
              <AddRightInner>
                <div className="flexNullCenter">
                  <AddImgWrapper className="flexCenter">
                    <img src={ContactImg1} alt="office" />
                  </AddImgWrapper>
                  <AddImgWrapper>
                    <img src={ContactImg4} alt="office" />
                  </AddImgWrapper>
                </div>
                <div className="flexNullCenter">
                  <AddImgWrapper>
                    <img src={ContactImg2} alt="office" />
                  </AddImgWrapper>
                  <AddImgWrapper>
                    <img src={ContactImg3} alt="office" />
                  </AddImgWrapper>
                </div>
              </AddRightInner>
            </AddRight>
          </Advertising>
        </div>
      </div>
    </Wrapper>
  );
}

const Wrapper = styled.section`
  width: 100%;
  margin-top: 100px;
`;

const HeaderInfo = styled.div`
  padding: 70px 0 30px 0;
  @media (max-width: 860px) {
    text-align: center;
  }
`;

const Form = styled.form`
  padding: 70px 0 30px 0;
  input,
  textarea {
    width: 100%;
    background-color: transparent;
    border: 0px;
    outline: none;
    box-shadow: none;
    border-bottom: 1px solid var(--text-muted);
    margin-bottom: 30px;
  }
  input {
    height: 50px;
  }
  textarea {
    min-height: 100px;
  }
  @media (max-width: 860px) {
    padding: 30px 0;
  }
`;

const ButtonWrapper = styled.div`
   max-width: 190px;
  @media (max-width: 960px) {
    margin: 0 auto;
  }
`;

const ButtonInput = styled.input`
  background-color: var(--primary) !important;
  color: #fff !important;
  border: 1px solid var(--primary);
  padding: 15px;
  cursor: pointer;
  width: 100%;
  max-width: 220px;
  border-radius: 8px;
  outline: none;
  :hover {
    background-color: var(--primary-hover) !important;
    border: 1px solid var(--primary-hover) !important;
    color: #fff !important;
  }
  @media (max-width: 991px) {
    margin: 0 auto;
  }
`;

const SubmitWrapper = styled.div`
  display: flex;
  @media (max-width: 991px) {
    width: 100%;
    margin-bottom: 50px;
  }
`;

const Advertising = styled.div`
  display: flex;
  justify-content: space-between;

  margin: 0px 0;
  padding: 0px 0;
  @media (max-width: 1160px) {
    flex-direction: column;
    padding: 100px 0 40px 0;
  }
  @media (max-width: 860px) {
    padding: 0 0 30px 0;
    margin: 80px 0 0px 0;
  }
`;

const AddLeft = styled.div`
  width: 48%;
  p {
    max-width: 475px;
  }
  @media (max-width: 860px) {
    width: 100%;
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
  width: 48%;
  @media (max-width: 860px) {
    width: 100%;
    order: 1;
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
`;

const AddImgWrapper = styled.div`
  width: 100%;
  margin: 0;
  min-height: 0;
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
    border-radius: 1rem;
    box-shadow: 0 2px 15px rgba(0, 0, 0, 0.3);
  }
`;

export { Wrapper, HeaderInfo, Form, ButtonWrapper, ButtonInput, SubmitWrapper, Advertising, AddLeft, AddRight, AddRightInner, AddImgWrapper };
