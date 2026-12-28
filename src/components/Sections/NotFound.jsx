import React from "react";
import { Link } from "react-router-dom";

const NotFound = () => (
  <div style={{ textAlign: "center", padding: "190px 20px 120px", minHeight: "100vh" }}>
    <h1 className="grad-text" style={{ fontSize: "clamp(6rem, 20vw, 12rem)", lineHeight: 1, fontWeight: 700 }}>
      404
    </h1>
    <h2 style={{ fontSize: "1.9rem", margin: "16px 0 10px" }}>Signal lost</h2>
    <p style={{ color: "var(--text-muted)", marginBottom: "32px" }}>
      The page you are looking for does not exist or has moved. Head back home to keep exploring.
    </p>
    <Link to="/home" className="btn btn-primary">
      Back to Home
    </Link>
  </div>
);

export default NotFound;
