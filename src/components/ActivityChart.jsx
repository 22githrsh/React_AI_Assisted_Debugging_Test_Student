function ActivityChart({ activity }) {
  const maxMinutes = Math.max(...activity.map((item) => item.minutes));

  return (
    <div className="activity-card">
      <div className="activity-heading">
        <div><p className="eyebrow">YOUR CONSISTENCY</p><h3>Weekly activity</h3></div>
        <span className="activity-menu">•••</span>
      </div>
      <div className="chart">
        {activity.map((item) => (
          <div className="chart-column" key={item.day}>
            <div className="bar-area">
              <div className="bar" style={{ height: `${(item.minutes / maxMinutes) * 100}` }} />
            </div>
            <span>{item.day}</span>
          </div>
        ))}
      </div>
      <div className="chart-summary"><strong>{activity.reduce((sum, item) => sum + item.minutes, 0)} min</strong><span>total learning time</span></div>
    </div>
  );
}

export default ActivityChart;