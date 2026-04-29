export default function EldLogs({ logs }) {
  return (
    <div style={{ padding: 20 }}>
      <h3>ELD Logs</h3>

      {logs.map((day) => (
        <div key={day.day} style={{ marginBottom: 10 }}>
          <strong>Day {day.day}</strong>
          <ul>
            {day.segments.map((seg, i) => (
              <li key={i}>
                {seg.status}: {seg.from.toFixed(2)} → {seg.to.toFixed(2)}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}