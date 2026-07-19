import { useState } from "react";
import { JOB_POSTINGS, TRACKS } from "../data/jobPostings.js";
import { LEARNING_RESOURCES } from "../data/learningResources.js";
import { PROJECT_IDEAS, FALLBACK_PROJECT_IDEA } from "../data/projectIdeas.js";
import { analyzeSkillGap, defaultTrackId } from "../lib/insights.js";
import { matchScore, textToStems } from "../lib/matching.js";

// Finds the learning resource whose tags best cover the given skill.
export function findCourseFor(skillName) {
  const skillStems = textToStems(skillName);
  let best = null;
  let bestScore = 0;
  for (const resource of LEARNING_RESOURCES) {
    const score = matchScore(resource.tags, skillStems);
    if (score > bestScore) {
      best = resource;
      bestScore = score;
    }
  }
  return best;
}

function SkillGapAnalyzer({ profile }) {
  const [trackId, setTrackId] = useState(() =>
    defaultTrackId(profile, TRACKS)
  );

  if (!profile) {
    return (
      <div className="finder">
        <h2>Skill Gap Analyzer</h2>
        <p className="notice">
          Save your Career Profile first — this feature compares your skills
          and resume against what employers ask for.
        </p>
      </div>
    );
  }

  // One analysis per career track, so the user can compare paths.
  const analyses = TRACKS.map((track) => ({
    ...track,
    gap: analyzeSkillGap(
      profile,
      JOB_POSTINGS.filter((p) => p.track === track.id)
    ),
  }));
  const active = analyses.find((a) => a.id === trackId);
  const { have, missing, totalPostings } = active.gap;
  const totalSkills = have.length + missing.length;
  const topMissing = missing.slice(0, 3);
  const hasResume = Boolean(profile.resumeText && profile.resumeText.trim());

  return (
    <div className="finder">
      <h2>Skill Gap Analyzer</h2>
      <p className="form-intro">
        How ready you are for each career path — click a path to see its full
        breakdown.
      </p>

      {!hasResume && (
        <p className="notice">
          You haven't pasted a resume yet — the analysis only sees your skills
          list. Add your resume on the Profile tab for a fuller picture.
        </p>
      )}

      <div className="compare-grid">
        {analyses.map((a) => {
          const aTotal = a.gap.have.length + a.gap.missing.length;
          const percent =
            aTotal > 0 ? Math.round((a.gap.have.length / aTotal) * 100) : 0;
          return (
            <button
              key={a.id}
              className={
                a.id === trackId ? "compare-card active" : "compare-card"
              }
              onClick={() => setTrackId(a.id)}
            >
              <span className="compare-label">{a.label}</span>
              <span className="compare-score">
                {a.gap.have.length} of {aTotal} skills · {percent}% ready
              </span>
              <span className="progress-track">
                <span
                  className="progress-fill"
                  style={{ width: `${percent}%` }}
                />
              </span>
            </button>
          );
        })}
      </div>

      <p className="gap-headline">
        For <strong>{active.label}</strong>: you already show evidence of{" "}
        <strong>{have.length}</strong> of <strong>{totalSkills}</strong>{" "}
        in-demand skills (from {totalPostings} postings).
      </p>

      <div className="gap-columns">
        <div className="gap-column">
          <h3>✅ You have</h3>
          {have.length === 0 ? (
            <p className="card-description">
              Nothing matched yet — try adding more detail to your skills and
              resume.
            </p>
          ) : (
            <ul className="skill-tags">
              {have.map((skill) => (
                <li key={skill.name} className="chip-have">
                  {skill.name} · {skill.count}/{totalPostings} postings
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="gap-column">
          <h3>🎯 Missing</h3>
          <ul className="skill-tags">
            {missing.map((skill) => (
              <li key={skill.name} className="chip-missing">
                {skill.name} · {skill.count}/{totalPostings} postings
              </li>
            ))}
          </ul>
        </div>
      </div>

      <section className="intel-section">
        <h3>Fastest ways to close the gap</h3>
        <p className="card-description">
          Your top {topMissing.length} missing skills for {active.label},
          ranked by employer demand — each with a course and a portfolio
          project.
        </p>
        <ul className="opportunity-list">
          {topMissing.map((skill) => {
            const course = findCourseFor(skill.name);
            const idea = PROJECT_IDEAS[skill.name] || FALLBACK_PROJECT_IDEA;
            return (
              <li key={skill.name} className="opportunity-card">
                <div className="card-header">
                  <h3>{skill.name}</h3>
                  <span className="match-badge">
                    wanted by {skill.count}/{totalPostings} postings
                  </span>
                </div>
                <p className="card-description">
                  <strong>📚 Learn it:</strong>{" "}
                  {course ? (
                    <>
                      <a href={course.url} target="_blank" rel="noreferrer">
                        {course.title}
                      </a>{" "}
                      ({course.provider},{" "}
                      {course.cost === 0 ? "free" : `$${course.cost}`})
                    </>
                  ) : (
                    "no curated match yet — search Coursera or YouTube for this exact phrase"
                  )}
                </p>
                <p className="card-description">
                  <strong>🛠️ Prove it:</strong> {idea}
                </p>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}

export default SkillGapAnalyzer;
