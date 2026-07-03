import { decimalToTime } from "../utils/greedyAlgorithm";

export default function GanttChart({ selected, rejected, userStart, userEnd }) {
  if (!selected || selected.length === 0) return null;

  const chartStart = Math.max(0, Math.floor(userStart) - 1);
  const chartEnd = Math.min(24, Math.ceil(userEnd) + 1);
  const totalHours = chartEnd - chartStart;

  const hours = [];
  for (let h = chartStart; h <= chartEnd; h++) {
    hours.push(h);
  }

  const getBarStyle = (masuk, keluar) => {
    const leftPercent = ((masuk - chartStart) / totalHours) * 100;
    const widthPercent = ((keluar - masuk) / totalHours) * 100;
    return {
      left: `${leftPercent}%`,
      width: `${widthPercent}%`,
    };
  };

  return (
    <div className="gantt-section">
      <div className="gantt-container">
        <div className="gantt-header">
          <div className="gantt-header__title">Visualisasi Timeline</div>
          <div className="gantt-header__subtitle">
            Gantt chart jadwal wisata — {decimalToTime(userStart)} s/d{" "}
            {decimalToTime(userEnd)}
          </div>
        </div>

        <div className="gantt-body">
          <div className="gantt-chart">
            {/* Time labels */}
            <div className="gantt-chart__time-header">
              {hours.map((h) => (
                <div className="gantt-chart__hour" key={h}>
                  {String(h).padStart(2, "0")}:00
                </div>
              ))}
            </div>

            {/* Selected rows */}
            {selected.map((item) => (
              <div className="gantt-chart__row" key={`selected-${item.id}`}>
                <div className="gantt-chart__row-label">{item.destinasi}</div>
                <div className="gantt-chart__row-bar-area">
                  <div
                    className="gantt-chart__bar gantt-chart__bar--selected"
                    style={getBarStyle(item.masuk, item.keluar)}
                    title={`${item.destinasi}: ${decimalToTime(item.masuk)} - ${decimalToTime(item.keluar)}`}
                  >
                    {decimalToTime(item.masuk)} - {decimalToTime(item.keluar)}
                  </div>
                </div>
              </div>
            ))}

            {/* Separator */}
            {rejected.length > 0 && <hr className="gantt-separator" />}

            {/* Rejected rows */}
            {rejected.map((item) => (
              <div className="gantt-chart__row" key={`rejected-${item.id}`}>
                <div className="gantt-chart__row-label">{item.destinasi}</div>
                <div className="gantt-chart__row-bar-area">
                  <div
                    className="gantt-chart__bar gantt-chart__bar--rejected"
                    style={getBarStyle(item.masuk, item.keluar)}
                    title={`${item.destinasi}: ${decimalToTime(item.masuk)} - ${decimalToTime(item.keluar)} (Ditolak)`}
                  >
                    {decimalToTime(item.masuk)} - {decimalToTime(item.keluar)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
