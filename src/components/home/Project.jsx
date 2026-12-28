import React from "react";
import { github, projects } from "../../editable-stuff/config";
import { Arrow } from "../Navbar";

export default function Project() {
  return (
    <section id="projects" className="wrap section">
      <div className="headline">
        <h2>Projects</h2>
        <a href={github}>All repositories <Arrow /></a>
      </div>
      {projects.map(project => (
        <a key={project.name} href={project.url} className="project">
          <h3>{project.name} <Arrow /></h3>
          <p>{project.summary}</p>
        </a>
      ))}
    </section>
  );
}
