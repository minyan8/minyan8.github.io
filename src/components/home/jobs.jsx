import React from "react";
import { jobs } from "../../editable-stuff/config";

export default function WorkExperience() {
  return (
    <section id="workexperience" className="wrap section">
      <h2>Experience</h2>
      <div className="timeline">
        {jobs.map(job => (
          <article key={job.company}>
            <div>
              <h3>{job.company}</h3>
              <p className="position">{job.title}</p>
              <p className="dates">{job.date}</p>
            </div>
            <div>
              <p>{job.description}</p>
              <ul className="tags">
                {job.tags.map(tag => <li key={tag}>{tag}</li>)}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
