import { useState } from "react";

const EMPTY_PROFILE = {
  currentJob: "",
  targetJob: "",
  skills: "",
  yearsExperience: "",
  location: "",
  hoursPerWeek: "",
  budget: "",
  linkedinUrl: "",
  resumeText: "",
};

function ProfileForm({ initialProfile, onSave }) {
  const [form, setForm] = useState(initialProfile ?? EMPTY_PROFILE);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm({ ...form, [name]: value });
  }

  function handleSubmit(event) {
    event.preventDefault();
    onSave(form);
  }

  return (
    <form className="profile-form" onSubmit={handleSubmit}>
      <h2>Your Career Profile</h2>
      <p className="form-intro">
        Everything the app recommends will be personalized from this profile.
      </p>

      <div className="form-grid">
        <label>
          Current job
          <input
            name="currentJob"
            value={form.currentJob}
            onChange={handleChange}
            placeholder="e.g. Ultrasound Technologist"
            required
          />
        </label>

        <label>
          Target job
          <input
            name="targetJob"
            value={form.targetJob}
            onChange={handleChange}
            placeholder="e.g. AI Product Manager (Healthcare)"
            required
          />
        </label>

        <label>
          Years of experience
          <input
            name="yearsExperience"
            type="number"
            min="0"
            value={form.yearsExperience}
            onChange={handleChange}
            placeholder="e.g. 6"
          />
        </label>

        <label>
          Location
          <input
            name="location"
            value={form.location}
            onChange={handleChange}
            placeholder="e.g. Toronto, Canada"
          />
        </label>

        <label>
          Hours available per week
          <input
            name="hoursPerWeek"
            type="number"
            min="0"
            value={form.hoursPerWeek}
            onChange={handleChange}
            placeholder="e.g. 10"
          />
        </label>

        <label>
          Monthly budget for learning ($)
          <input
            name="budget"
            type="number"
            min="0"
            value={form.budget}
            onChange={handleChange}
            placeholder="e.g. 50"
          />
        </label>
      </div>

      <label>
        LinkedIn profile URL
        <input
          name="linkedinUrl"
          type="url"
          value={form.linkedinUrl}
          onChange={handleChange}
          placeholder="https://www.linkedin.com/in/your-name"
        />
      </label>

      <label>
        Skills (separate with commas)
        <textarea
          name="skills"
          rows="3"
          value={form.skills}
          onChange={handleChange}
          placeholder="e.g. patient care, ultrasound imaging, medical terminology, teamwork"
        />
      </label>

      <label>
        Paste your resume text
        <textarea
          name="resumeText"
          rows="8"
          value={form.resumeText}
          onChange={handleChange}
          placeholder="Paste the text of your resume here. Later features will analyze it to find your skill gaps."
        />
      </label>

      <button type="submit" className="primary-button">
        Save my profile
      </button>
    </form>
  );
}

export default ProfileForm;
