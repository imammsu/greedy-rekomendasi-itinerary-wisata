import { useState } from "react";

export default function ScheduleInput({ onSubmit, isLoading }) {
  const [startTime, setStartTime] = useState("06:00");
  const [endTime, setEndTime] = useState("22:00");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(startTime, endTime);
  };

  return (
    <div className="schedule-input">
      <form className="schedule-input__form" onSubmit={handleSubmit}>
        <div className="schedule-input__group">
          <label className="schedule-input__label" htmlFor="start-time">
            Jam Mulai Wisata
          </label>
          <input
            id="start-time"
            className="schedule-input__field"
            type="time"
            value={startTime}
            onChange={(e) => setStartTime(e.target.value)}
            required
          />
        </div>
        <div className="schedule-input__group">
          <label className="schedule-input__label" htmlFor="end-time">
            Jam Selesai Wisata
          </label>
          <input
            id="end-time"
            className="schedule-input__field"
            type="time"
            value={endTime}
            onChange={(e) => setEndTime(e.target.value)}
            required
          />
        </div>
        <button
          className="schedule-input__btn"
          type="submit"
          disabled={isLoading}
        >
          {isLoading ? "Memproses..." : "Buat Itinerary"}
        </button>
      </form>
    </div>
  );
}
