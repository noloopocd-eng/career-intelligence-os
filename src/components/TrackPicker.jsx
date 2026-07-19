function TrackPicker({ tracks, activeId, onChange }) {
  return (
    <div className="track-picker">
      {tracks.map((track) => (
        <button
          key={track.id}
          className={
            track.id === activeId ? "track-button active" : "track-button"
          }
          onClick={() => onChange(track.id)}
        >
          {track.label}
        </button>
      ))}
    </div>
  );
}

export default TrackPicker;
