import { JOB_POSTINGS } from "../data/jobPostings.js";
import { countItems, relevantPostings } from "../lib/insights.js";

// A horizontal bar per item, sized by how many postings mention it.
function BarList({ items, total }) {
  return (
    <ul className="bar-list">
      {items.map((item) => (
        <li key={item.name} className="bar-row">
          <span className="bar-label">{item.name}</span>
          <span className="bar-track">
            <span
              className="bar-fill"
              style={{ width: `${(item.count / total) * 100}%` }}
            />
          </span>
          <span className="bar-count">
            {item.count}/{total}
          </span>
        </li>
      ))}
    </ul>
  );
}

function JobIntelligence({ profile }) {
  const postings = relevantPostings(profile, JOB_POSTINGS);
  const total = postings.length;
  const skills = countItems(postings.map((p) => p.skills));
  const tools = countItems(postings.map((p) => p.tools));
  const certifications = countItems(postings.map((p) => p.certifications));

  return (
    <div className="finder">
      <h2>Job Intelligence</h2>
      <p className="form-intro">
        What {total} recent postings for{" "}
        {profile ? (
          <>
            roles like <strong>{profile.targetJob}</strong>
          </>
        ) : (
          "healthcare product and clinical roles"
        )}{" "}
        actually ask for — so you study what the market rewards, not what
        sounds impressive.
      </p>

      <section className="intel-section">
        <h3>Most requested skills</h3>
        <BarList items={skills} total={total} />
      </section>

      <section className="intel-section">
        <h3>Tools worth learning</h3>
        <BarList items={tools} total={total} />
      </section>

      <section className="intel-section">
        <h3>Certifications mentioned</h3>
        {certifications.length === 0 ? (
          <p className="card-description">
            None — evidence that certifications matter less than skills.
          </p>
        ) : (
          <>
            <BarList items={certifications} total={total} />
            <p className="card-description">
              Only {certifications.reduce((sum, c) => sum + c.count, 0)} of{" "}
              {total} postings mention a certification at all — skills and
              projects carry more weight.
            </p>
          </>
        )}
      </section>

      <section className="intel-section">
        <h3>Who's hiring</h3>
        <ul className="opportunity-list">
          {postings.map((posting) => (
            <li key={posting.id} className="opportunity-card">
              <div className="card-header">
                <h3>{posting.title}</h3>
              </div>
              <p className="card-meta">
                <span className="type-badge">{posting.company}</span>
                <span>{posting.location}</span>
                <span>Posted {posting.posted}</span>
              </p>
              <ul className="skill-tags">
                {posting.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

export default JobIntelligence;
