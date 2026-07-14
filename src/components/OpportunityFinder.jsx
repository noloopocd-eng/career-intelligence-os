import { useState } from "react";
import { OPPORTUNITIES } from "../data/opportunities.js";
import { matchScore, profileStems } from "../lib/matching.js";

const TYPE_OPTIONS = [
  "all",
  "hackathon",
  "conference",
  "meetup",
  "networking",
  "workshop",
  "webinar",
  "career fair",
  "competition",
];

function formatDate(isoDate) {
  return new Date(`${isoDate}T12:00:00`).toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function OpportunityFinder({ profile }) {
  const [typeFilter, setTypeFilter] = useState("all");
  const [formatFilter, setFormatFilter] = useState("all");
  const [costFilter, setCostFilter] = useState("all");
  const [searchText, setSearchText] = useState("");

  const query = searchText.trim().toLowerCase();
  const stems = profileStems(profile);

  const results = OPPORTUNITIES.filter((opp) => {
    if (typeFilter !== "all" && opp.type !== typeFilter) return false;
    if (formatFilter !== "all" && opp.format !== formatFilter) return false;
    if (costFilter === "free" && opp.cost !== 0) return false;
    if (costFilter === "paid" && opp.cost === 0) return false;
    if (query) {
      const haystack =
        `${opp.title} ${opp.location} ${opp.description} ${opp.tags.join(" ")}`.toLowerCase();
      if (!haystack.includes(query)) return false;
    }
    return true;
  })
    .map((opp) => ({ ...opp, score: matchScore(opp.tags, stems) }))
    .sort((a, b) => b.score - a.score || a.date.localeCompare(b.date));

  return (
    <div className="finder">
      <h2>Opportunity Finder</h2>
      <p className="form-intro">
        Events, hackathons, and communities that move you toward your target
        role. Best matches for your profile appear first.
      </p>

      {!profile && (
        <p className="notice">
          Tip: save your Career Profile first and these results will be
          personalized to your goal.
        </p>
      )}

      <div className="finder-controls">
        <label>
          Type
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
          >
            {TYPE_OPTIONS.map((type) => (
              <option key={type} value={type}>
                {type === "all" ? "All types" : type}
              </option>
            ))}
          </select>
        </label>

        <label>
          Format
          <select
            value={formatFilter}
            onChange={(e) => setFormatFilter(e.target.value)}
          >
            <option value="all">Online + in-person</option>
            <option value="online">Online only</option>
            <option value="in-person">In-person only</option>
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

        <label className="search-control">
          Search
          <input
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            placeholder="e.g. imaging, Toronto, hackathon"
          />
        </label>
      </div>

      <p className="results-count">
        Showing {results.length} of {OPPORTUNITIES.length} opportunities
      </p>

      {results.length === 0 ? (
        <p className="empty-state">
          Nothing matches those filters. Try removing one — for example, allow
          both online and in-person events.
        </p>
      ) : (
        <ul className="opportunity-list">
          {results.map((opp) => (
            <li key={opp.id} className="opportunity-card">
              <div className="card-header">
                <h3>{opp.title}</h3>
                {opp.score >= 2 && (
                  <span className="match-badge">Good match</span>
                )}
              </div>

              <p className="card-meta">
                <span className="type-badge">{opp.type}</span>
                <span>{formatDate(opp.date)}</span>
                <span>{opp.location}</span>
                <span>{opp.cost === 0 ? "Free" : `$${opp.cost}`}</span>
              </p>

              <p className="card-description">{opp.description}</p>

              <div className="card-footer">
                <ul className="skill-tags">
                  {opp.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
                <a href={opp.url} target="_blank" rel="noreferrer">
                  Learn more →
                </a>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default OpportunityFinder;
