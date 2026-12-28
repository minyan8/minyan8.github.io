import React from "react";
import { github, linkedin, scholar } from "../../editable-stuff/config";
import { Arrow } from "../Navbar";
import maple from "../../assets/img/maple.svg";
import portrait from "../../editable-stuff/me.jpg";

export default function MainBody() {
  return (
    <section id="home">
      <div className="wrap hero">
        <div className="intro">
          <h1>Yan Min<img className="maple" src={maple} alt="" /></h1>
          <p className="role">Machine Learning Engineer</p>
          <p className="bio">I build AI agents and post-train multimodal models at <strong>Alibaba</strong>. Previously at <strong>Baidu</strong> and <strong>Huawei Canada</strong>.</p>
          <div className="social">
            <a href={github}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="11.6"/>
                <path fill="white" d="M9 24v-4c-3 .8-4-.6-4.7-2-.5-.9-1.6-1.2-1.3-1.5s1.6-.2 2.5.9c.9 1.2 2 1.3 3.6.7.1-.8.5-1.4.9-1.7-3.8-.4-5.6-2-5.6-5.5 0-1.4.5-2.5 1.4-3.4a5 5 0 0 1 .1-3.2c1.6 0 2.6.8 3.5 1.3a11 11 0 0 1 5.2 0c.9-.5 1.9-1.3 3.5-1.3.4 1 .5 2 .1 3.2.9.9 1.4 2 1.4 3.4 0 3.5-1.8 5.1-5.6 5.5.6.5 1 1.2 1 2.4V24z"/>
              </svg>GitHub <Arrow />
            </a>
            <a href={linkedin}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="1" y="1" width="22" height="22" rx="2.3"/>
                <circle cx="6.4" cy="7" r="1.8" fill="white"/>
                <path fill="white" d="M4.8 10H8v9.4H4.8zm5.3 0h3.1v1.3c1.9-2.9 6.7-2.1 6.7 2.6v5.5h-3.2v-5c0-2.5-3.4-2.6-3.4 0v5h-3.2z"/>
              </svg>LinkedIn <Arrow />
            </a>
            <a href={scholar}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M0 8.5 12 2l12 6.5L12 15zM5 13l7 3.8 7-3.8v5c-3 3.6-11 3.6-14 0zm16-2 2-1v8h-2z"/></svg>
              Google Scholar <Arrow />
            </a>
          </div>
        </div>
        <div className="portrait">
          <img src={portrait} alt="Yan Min by the waterfront" width="1876" height="1876" />
        </div>
      </div>
    </section>
  );
}
