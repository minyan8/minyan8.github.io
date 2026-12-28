import React from "react";
import { skills } from "../../editable-stuff/config";

export default function AboutMe() {
  return (
    <section id="aboutme" className="section wrap" aria-labelledby="about-heading">
      <h2 id="about-heading">About me</h2>
      <p className="about">
        I studied automation at{" "}
        <a href="https://www.nju.edu.cn/en/" target="_blank" rel="noopener noreferrer">Nanjing University</a>{" "}
        (B.Eng., 2022). I then earned a thesis-based M.A.Sc. in Electrical and Computer Engineering at{" "}
        <a href="https://www.mcmaster.ca/" target="_blank" rel="noopener noreferrer">McMaster University</a>{" "}
        in Hamilton, Ontario, Canada (2025). I worked with{" "}
        <a href="https://www.ece.mcmaster.ca/~junchen/" target="_blank" rel="noopener noreferrer">Dr. Jun Chen</a>{" "}
        on computer vision.
      </p>
      <dl id="skills">
        {skills.map(([area, items]) => (
          <div key={area}><dt>{area}</dt><dd>{items}</dd></div>
        ))}
      </dl>
      <p className="personal"><q>Outside of work, I enjoy cars, exploring new places, and conversations that cross languages and cultures.</q></p>
    </section>
  );
}
