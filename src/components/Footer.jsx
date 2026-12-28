import React from "react";
import { email } from "../editable-stuff/config";
import { Arrow } from "./Navbar";

export default function Footer() {
  return (
    <footer id="contact">
      <div className="wrap">
        <h2>Get in touch</h2>
        <p>I’d love to hear about applied ML roles and research collaborations.</p>
        <a href={"mailto:" + email}>{email} <Arrow /></a>
        <div className="bottom">
          <span>© {new Date().getFullYear()} Yan Min</span>
          <a href="#home">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
