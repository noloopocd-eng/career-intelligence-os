import { useState } from "react";
import { LEARNING_RESOURCES } from "../data/learningResources.js";
import { matchScore, profileStems } from "../lib/matching.js";

const KIND_OPTIONS = ["all", "course", "certification", "book", "youtube"];

function LearningFinder({ profile }) {
  const [kindFilter, setKindFilter] = useState("all");
  const [costFilter, setCostFilter] = useState("all");

  const stems = profileStems(profile);
  const budget =
    profile && profile.budget !== "" ? Number(profile.budget) : null;
  const hoursPerWeek =
    profile && profile.hoursPerWeek !== ""
      ? Number(profile.hoursPerWeek)
      : null;

  const results = LEARNING_RESOURCES.filter((res) => {
    if (kindFilter !== "all" && res.kind !== kindFilter) return false;
    if (costFilter === "free" && res.cost !== 0) return false;
    if (costFilter === "paid" && res.cost === 0) return false;
    return true;
  })
    .map((res) => ({ ...res, score: matchScore(res.tags, stems) }))
    .sort((a, b) => b.score - a.score || a.cost - b.cost);

  return (
    <div className="finder">
      <h2>Learning Finder</h2>
      <p className="form-intro">
        Courses, books, and certifications ranked by how well they fit your
        target role — with your budget and weekly time taken into account.
      </p>

      {!profile && (
        <p className="notice">
          Tip: save your Career Profile first and this list will be ranked and
          budget-checked for you.
        </p>
      )}

      <div className="finder-controls">
        <label>
          Type
          <select
            value={kindFilter}
            onChange={(e) => setKindFilter(e.target.value)}
          >
            {KIND_OPTIONS.map((kind) => (
              <option key={kind} value={kind}>
                {kind === "all" ? "All types" : kind}
              </option>
            ))}
          </select>
        </label>

        <label>
          Cost
          <select
            value={costFilter}
            onChange={(e) => setCostFilter(e.target.value)}
          >
            <option value="all">Any cost</option>
            <option value="free">Free only</option>
            <option value="paid">Paid only</option>
          </select>
        </label>
      </div>

      <p className="results-count">
        Showing {results.length} of {LEARNING_RESOURCES.length} resources,
        best match first
      </p>

      <ul className="opportunity-list">
        {results.map((res) => {
          const weeks =
            hoursPerWeek && hoursPerWeek > 0
              ? Math.max(1, Math.ceil(res.hours / hoursPerWeek))
              : null;
          return (
            <li key={res.id} className="opportunity-card">
              <div className="card-header">
                <h3>{res.title}</h3>
                {res.score >= 2 && (
                  <span className="match-badge">Good match</span>
                )}
              </div>

              <p className="card-meta">
                <span className="type-badge">{res.kind}</span>
                <span>{res.provider}</span>
                <span>{res.cost === 0 ? "Free" : `$${res.cost}`}</span>
                <span>≈ {res.hours} hours</span>
                {weeks && (
                  <span>
                    ≈ {weeks} week{weeks > 1 ? "s" : ""} at your pace
                  </span>
                )}
                {budget !== null && res.cost > 0 && res.cost <= budget && (
                  <span className="fit-badge">Within budget</span>
                )}
              </p>

              <p className="card-description">{res.description}</p>

              <div className="card-footer">
                <ul className="skill-tags">
                  {res.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
                <a href={res.url} target="_blank" rel="noreferrer">
                  Learn more →
                </a>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default LearningFinder;
