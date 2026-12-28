import React, { useState } from "react";
import { email } from "../editable-stuff/config";

export function Arrow() {
  return <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3.5 12.5l9-9m-8 0h8v8" />
  </svg>;
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <header onKeyDown={event => {
      if (event.key === "Escape" && open) {
        close();
        event.currentTarget.querySelector("button").focus();
      }
    }} onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) close();
    }}>
      <div className="wrap bar">
        <a href="#home" className="logo" onClick={close}>
          <img src="/min.svg" width="76" height="40" alt="Yan Min" />
        </a>
        <button type="button" className="toggle" onClick={() => setOpen(!open)}
          aria-expanded={open} aria-controls="links" aria-label={open ? "Close menu" : "Open menu"}>
          <svg width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d={open ? "M5 5l14 14m0-14L5 19" : "M2 8h20M2 16h20"} />
          </svg>
        </button>
        <nav id="links" aria-label="Main" className={open ? "open" : ""} onClick={close}>
          <a href="#workexperience">Experience</a>
          <a href="#publication">Research</a>
          <a href="#projects">Projects</a>
          <a href="#aboutme">About</a>
        </nav>
        <a className="contact" href={"mailto:" + email} onClick={close}>Get in touch <Arrow /></a>
      </div>
    </header>
  );
}
