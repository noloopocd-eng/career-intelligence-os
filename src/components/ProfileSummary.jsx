function ProfileSummary({ profile, onEdit }) {
  const skillList = profile.skills
    .split(",")
    .map((skill) => skill.trim())
    .filter((skill) => skill.length > 0);

  return (
    <div className="profile-summary">
      <h2>Your Career Profile</h2>

      <div className="journey-card">
        <div className="journey-role">
          <span className="journey-label">Today</span>
          <strong>{profile.currentJob}</strong>
        </div>
        <span className="journey-arrow">→</span>
        <div className="journey-role">
          <span className="journey-label">Goal</span>
          <strong>{profile.targetJob}</strong>
        </div>
      </div>

      <dl className="summary-grid">
        <div>
          <dt>Experience</dt>
          <dd>{profile.yearsExperience || "—"} years</dd>
        </div>
        <div>
          <dt>Location</dt>
          <dd>{profile.location || "—"}</dd>
        </div>
        <div>
          <dt>Time per week</dt>
          <dd>{profile.hoursPerWeek || "—"} hours</dd>
        </div>
        <div>
          <dt>Monthly budget</dt>
          <dd>{profile.budget ? `$${profile.budget}` : "—"}</dd>
        </div>
      </dl>

      {skillList.length > 0 && (
        <div className="skills-section">
          <h3>Skills ({skillList.length})</h3>
          <ul className="skill-tags">
            {skillList.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="summary-meta">
        {profile.linkedinUrl && (
          <p>
            LinkedIn:{" "}
            <a href={profile.linkedinUrl} target="_blank" rel="noreferrer">
              {profile.linkedinUrl}
            </a>
          </p>
        )}
        <p>
          Resume on file:{" "}
          {profile.resumeText.trim()
            ? `yes (${profile.resumeText.trim().split(/\s+/).length} words)`
            : "not yet"}
        </p>
      </div>

      <button className="secondary-button" onClick={onEdit}>
        Edit profile
      </button>
    </div>
  );
}

export default ProfileSummary;
