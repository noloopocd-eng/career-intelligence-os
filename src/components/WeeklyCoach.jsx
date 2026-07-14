import { OPPORTUNITIES } from "../data/opportunities.js";
import { LEARNING_RESOURCES } from "../data/learningResources.js";
import { JOB_POSTINGS } from "../data/jobPostings.js";
import { PROJECT_IDEAS, FALLBACK_PROJECT_IDEA } from "../data/projectIdeas.js";
import { analyzeSkillGap, relevantPostings } from "../lib/insights.js";
import { matchScore, profileStems, tagMatches } from "../lib/matching.js";

// ISO week number (1-53). Using the week as an index means the plan
// changes every Monday but stays stable within a week — deterministic,
// no randomness, so the user sees the same plan all week.
function getWeekNumber(d) {
  const date = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  const day = date.getUTCDay() || 7;
  date.setUTCDate(date.getUTCDate() + 4 - day);
  const yearStart = new Date(Date.UTC(date.getUTCFullYear(), 0, 1));
  return Math.ceil(((date - yearStart) / 86400000 + 1) / 7);
}

function pickRotating(list, week) {
  return list.length > 0 ? list[week % list.length] : null;
}

const NETWORK_TYPES = ["networking", "meetup"];

function WeeklyCoach({ profile }) {
  if (!profile) {
    return (
      <div className="finder">
        <h2>Weekly Career Coach</h2>
        <p className="notice">
          Save your Career Profile first — the coach builds your weekly plan
          from it.
        </p>
      </div>
    );
  }

  const stems = profileStems(profile);
  const fullStems = profileStems(profile, { includeResume: true });
  const now = new Date();
  const week = getWeekNumber(now);
  const todayIso = now.toISOString().slice(0, 10);

  const upcoming = OPPORTUNITIES.filter((opp) => opp.date >= todayIso)
    .map((opp) => ({
      ...opp,
      score: matchScore(opp.tags, stems),
      matched: opp.tags.filter((tag) => tagMatches(tag, stems)),
    }))
    .sort((a, b) => b.score - a.score || a.date.localeCompare(b.date));

  const eventPick = pickRotating(
    upcoming.filter((opp) => !NETWORK_TYPES.includes(opp.type)).slice(0, 5),
    week
  );
  const networkPick = pickRotating(
    upcoming.filter((opp) => NETWORK_TYPES.includes(opp.type)),
    week
  );

  const budget = profile.budget !== "" ? Number(profile.budget) : null;
  const affordable = LEARNING_RESOURCES.filter(
    (res) => budget === null || res.cost === 0 || res.cost <= budget
  )
    .map((res) => ({
      ...res,
      score: matchScore(res.tags, stems),
      matched: res.tags.filter((tag) => tagMatches(tag, stems)),
    }))
    .sort((a, b) => b.score - a.score || a.cost - b.cost);
  const coursePick = pickRotating(affordable.slice(0, 4), week);

  const myPostings = relevantPostings(profile, JOB_POSTINGS);
  const { missing, totalPostings } = analyzeSkillGap(profile, myPostings);
  const projectSkill = pickRotating(missing.slice(0, 3), week);
  const projectIdea = projectSkill
    ? PROJECT_IDEAS[projectSkill.name] || FALLBACK_PROJECT_IDEA
    : null;

  const jobPicks = myPostings.map((posting) => {
    const haveSkills = posting.skills.filter((skill) =>
      tagMatches(skill, fullStems)
    );
    return {
      ...posting,
      haveSkills,
      score:
        haveSkills.length + matchScore([posting.title, ...posting.tools], stems),
    };
  })
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);

  return (
    <div className="finder">
      <h2>Weekly Career Coach</h2>
      <p className="form-intro">
        Your focused plan for week {week}. One action per lane — small steps,
        every week, compound into a career change.
      </p>

      <div className="coach-grid">
        {eventPick && (
          <div className="coach-card">
            <p className="coach-kicker">📅 Attend</p>
            <h3>{eventPick.title}</h3>
            <p className="card-meta">
              <span className="type-badge">{eventPick.type}</span>
              <span>{eventPick.date}</span>
              <span>{eventPick.cost === 0 ? "Free" : `$${eventPick.cost}`}</span>
            </p>
            <p className="why-box">
              <strong>Why:</strong>{" "}
              {eventPick.matched.length > 0
                ? `It matches your goal on ${eventPick.matched.join(", ")}, and it's coming up soon.`
                : "It broadens your exposure beyond your current field — useful early in a transition."}
            </p>
            <a href={eventPick.url} target="_blank" rel="noreferrer">
              Learn more →
            </a>
          </div>
        )}

        {coursePick && (
          <div className="coach-card">
            <p className="coach-kicker">📚 Learn</p>
            <h3>{coursePick.title}</h3>
            <p className="card-meta">
              <span className="type-badge">{coursePick.kind}</span>
              <span>{coursePick.provider}</span>
              <span>{coursePick.cost === 0 ? "Free" : `$${coursePick.cost}`}</span>
            </p>
            <p className="why-box">
              <strong>Why:</strong>{" "}
              {coursePick.matched.length > 0
                ? `Covers ${coursePick.matched.join(", ")} — core to your target role`
                : "A strong foundation for your target role"}
              {coursePick.cost === 0
                ? ", and it's free."
                : budget !== null
                  ? `, and it fits your $${budget}/month budget.`
                  : "."}
            </p>
            <a href={coursePick.url} target="_blank" rel="noreferrer">
              Learn more →
            </a>
          </div>
        )}

        {projectSkill && (
          <div className="coach-card">
            <p className="coach-kicker">🛠️ Build</p>
            <h3>Project: {projectSkill.name}</h3>
            <p className="card-description">{projectIdea}</p>
            <p className="why-box">
              <strong>Why:</strong> "{projectSkill.name}" appears in{" "}
              {projectSkill.count} of {totalPostings} sample postings but isn't
              in your profile yet — a small project is the fastest, cheapest
              way to close that gap.
            </p>
          </div>
        )}

        {networkPick && (
          <div className="coach-card">
            <p className="coach-kicker">🤝 Connect</p>
            <h3>{networkPick.title}</h3>
            <p className="card-meta">
              <span className="type-badge">{networkPick.type}</span>
              <span>{networkPick.date}</span>
              <span>{networkPick.location}</span>
            </p>
            <p className="why-box">
              <strong>Why:</strong> Most career changers land their first role
              through people, not applications. This one is{" "}
              {networkPick.cost === 0 ? "free and " : ""}designed to be
              beginner-friendly.
            </p>
            <a href={networkPick.url} target="_blank" rel="noreferrer">
              Learn more →
            </a>
          </div>
        )}

        <div className="coach-card coach-card-wide">
          <p className="coach-kicker">📨 Apply</p>
          <h3>Jobs worth a look this week</h3>
          <ul className="coach-job-list">
            {jobPicks.map((job) => (
              <li key={job.id}>
                <strong>{job.title}</strong> — {job.company}, {job.location}
                <p className="why-box">
                  <strong>Why:</strong>{" "}
                  {job.haveSkills.length > 0
                    ? `You already show ${job.haveSkills.length} of the ${job.skills.length} listed skills (${job.haveSkills.join(", ")}).`
                    : `A stretch role — study its requirements to guide what you learn next.`}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default WeeklyCoach;
