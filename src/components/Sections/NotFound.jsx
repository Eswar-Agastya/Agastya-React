import React from "react";
import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div style={{ textAlign: "center", padding: "160px 20px", minHeight: "100vh" }}>
      <h1 className="extraBold" style={{ fontSize: "7rem", lineHeight: 1, color: "var(--primary)" }}>404</h1>
      <h2 className="font30 extraBold" style={{ margin: "16px 0 10px" }}>Page Not Found</h2>
      <p style={{ color: "var(--text-muted)", marginBottom: "30px" }}>
        The page you are looking for does not exist or has been moved.
      </p>
      <Link
        to="/home"
        style={{ display: "inline-block", padding: "14px 30px", borderRadius: "12px", background: "var(--primary)", color: "#fff", fontWeight: 600 }}
      >
        Back to Home
      </Link>
    </div>
  );
};

export default NotFound;