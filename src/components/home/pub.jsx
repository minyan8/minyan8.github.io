import React from "react";
import { papers, scholar } from "../../editable-stuff/config";
import { Arrow } from "../Navbar";

function Authors({ authors, contribution }) {
  const [before, after] = authors.split("Yan Min");
  return (
    <p className="authors">
      <span>{before}<strong>Yan Min</strong>{after}</span>
      {contribution && <small>{contribution}</small>}
    </p>
  );
}

export default function Publication() {
  return (
    <section id="publication" className="wrap section" aria-labelledby="research-heading">
      <div className="headline">
        <h2 id="research-heading">Selected research</h2>
        <a href={scholar}>Google Scholar <Arrow /></a>
      </div>
      <div className="papers">
        {papers.map(paper => (
          <article key={paper.url}>
            <div className="venue">
              {paper.venue}
              {paper.note && <span>{paper.note}</span>}
            </div>
            <div>
              <h3><a href={paper.url}>{paper.title}</a></h3>
              <Authors authors={paper.authors} contribution={paper.contribution} />
              <p className="finding">{paper.summary}</p>
            </div>
            <div className="paper-links">
              <a href={paper.url} aria-label={`Paper · ${paper.title}`}>Paper <Arrow /></a>
              {paper.code && <a href={paper.code} aria-label={`Code · ${paper.title}`}>Code <Arrow /></a>}
              {paper.project && <a href={paper.project} aria-label={`Project · ${paper.title}`}>Project <Arrow /></a>}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
