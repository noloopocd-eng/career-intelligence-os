// All reads and writes of the career profile go through this file,
// so the rest of the app never needs to know WHERE data is stored.
// When we upgrade from localStorage to a real database later,
// this is the only file that changes.

const PROFILE_KEY = "cios.profile";

export function saveProfile(profile) {
  localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
}

export function loadProfile() {
  const raw = localStorage.getItem(PROFILE_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function clearProfile() {
  localStorage.removeItem(PROFILE_KEY);
}
