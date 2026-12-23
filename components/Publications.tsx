"use client";
import { useMemo, useState } from "react";
import { publications } from "../data/publications";

const categories = ["All", "Community mental health", "Clinical psychiatry", "Medication safety", "Behaviour & sleep"];

export default function Publications() {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [expanded, setExpanded] = useState(false);
  const matching = useMemo(() => publications.filter(p =>
    (category === "All" || p.category === category) &&
    (p.title + " " + p.journal + " " + p.year).toLowerCase().includes(query.trim().toLowerCase())
  ), [query, category]);
  const visible = expanded || query || category !== "All" ? matching : matching.slice(0, 3);

  return (
    <>
      <div className="research-toolbar">
        <div className="filters" role="group" aria-label="Research categories">
          {categories.map(c => (
            <button className={category === c ? "filter active" : "filter"} type="button" key={c}
              aria-pressed={category === c}
              onClick={() => { setCategory(c); setExpanded(false); }}>{c}</button>
          ))}
        </div>
        <label className="search-field">
          <span aria-hidden="true" className="search-icon">⌕</span>
          <span className="sr-only">Search publications</span>
          <input placeholder="Search publications" type="search" value={query} onChange={e => setQuery(e.target.value)} />
        </label>
      </div>
      <p className="results-count" aria-live="polite">{matching.length} publication{matching.length === 1 ? "" : "s"} found</p>
      <div className="publication-grid">
        {visible.map(p => (
          <article className="paper" key={p.title}>
            <div className="paper-meta"><span>{p.year}</span><span>{p.category}</span></div>
            <h3>{p.title}</h3>
            <p className="journal">{p.journal}</p>
            {p.description && <p className="paper-description">{p.description}</p>}
            <a className="text-link" href={p.url} target="_blank" rel="noopener noreferrer">Read publication <span aria-hidden="true">→</span></a>
          </article>
        ))}
      </div>
      {matching.length === 0 && <div className="empty-state"><h3>No matching publications</h3><p>Try a different term or reset the filters.</p><button type="button" className="button-outline button" onClick={() => { setQuery(""); setCategory("All"); }}>Reset filters</button></div>}
      {category === "All" && !query && matching.length > 3 && <div className="research-more">
        <button className="button button-outline" type="button" onClick={() => setExpanded(!expanded)}>{expanded ? "Show selected publications" : "View all " + matching.length + " publications"} <span aria-hidden="true">{expanded ? "−" : "+"}</span></button>
      </div>}
    </>
  );
}
