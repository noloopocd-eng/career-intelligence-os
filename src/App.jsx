import { useState } from "react";
import ProfileForm from "./components/ProfileForm.jsx";
import ProfileSummary from "./components/ProfileSummary.jsx";
import OpportunityFinder from "./components/OpportunityFinder.jsx";
import LearningFinder from "./components/LearningFinder.jsx";
import JobIntelligence from "./components/JobIntelligence.jsx";
import SkillGapAnalyzer from "./components/SkillGapAnalyzer.jsx";
import WeeklyCoach from "./components/WeeklyCoach.jsx";
import { loadProfile, saveProfile } from "./storage.js";
import "./App.css";

const VIEWS = [
  { id: "profile", label: "My Profile" },
  { id: "opportunities", label: "Opportunities" },
  { id: "learning", label: "Learning" },
  { id: "jobs", label: "Job Intel" },
  { id: "gap", label: "Skill Gap" },
  { id: "coach", label: "Weekly Coach" },
];

function App() {
  const [profile, setProfile] = useState(() => loadProfile());
  const [isEditing, setIsEditing] = useState(false);
  const [activeView, setActiveView] = useState("profile");

  function handleSave(newProfile) {
    saveProfile(newProfile);
    setProfile(newProfile);
    setIsEditing(false);
  }

  const showForm = profile === null || isEditing;

  return (
    <div className="app">
      <header className="app-header">
        <h1>Career Intelligence OS</h1>
        <p>Your personal guide from where you are to where you want to be.</p>

        <nav className="app-nav">
          {VIEWS.map((view) => (
            <button
              key={view.id}
              className={
                activeView === view.id ? "nav-button active" : "nav-button"
              }
              onClick={() => setActiveView(view.id)}
            >
              {view.label}
            </button>
          ))}
        </nav>
      </header>

      <main>
        {activeView === "profile" &&
          (showForm ? (
            <ProfileForm initialProfile={profile} onSave={handleSave} />
          ) : (
            <ProfileSummary
              profile={profile}
              onEdit={() => setIsEditing(true)}
            />
          ))}

        {activeView === "opportunities" && (
          <OpportunityFinder profile={profile} />
        )}

        {activeView === "learning" && <LearningFinder profile={profile} />}

        {activeView === "jobs" && <JobIntelligence profile={profile} />}

        {activeView === "gap" && <SkillGapAnalyzer profile={profile} />}

        {activeView === "coach" && <WeeklyCoach profile={profile} />}
      </main>
    </div>
  );
}

export default App;
