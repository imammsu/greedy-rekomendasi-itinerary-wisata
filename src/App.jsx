import { useState, useRef } from "react";
import destinations from "./data/destinations";
import { greedyASP, timeToDecimal, decimalToTime } from "./utils/greedyAlgorithm";
import DestinationCard from "./components/DestinationCard";
import ScheduleInput from "./components/ScheduleInput";
import ScheduleResult from "./components/ScheduleResult";
import GanttChart from "./components/GanttChart";

export default function App() {
  const [result, setResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const resultRef = useRef(null);

  const handleSubmit = (startTime, endTime) => {
    setIsLoading(true);

    setTimeout(() => {
      const userStart = timeToDecimal(startTime);
      const userEnd = timeToDecimal(endTime);

      if (userStart >= userEnd) {
        alert("Jam mulai harus lebih awal dari jam selesai!");
        setIsLoading(false);
        return;
      }

      const output = greedyASP(destinations, userStart, userEnd);
      setResult({ ...output, userStart, userEnd });
      setIsLoading(false);

      setTimeout(() => {
        resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    }, 400);
  };

  return (
    <div className="app-container">
      {/* Hero */}
      <header className="hero">
        <div className="hero__badge">Wisata Yogyakarta</div>
        <h1 className="hero__title">
          Rekomendasi Itinerary Wisata
        </h1>
        <p className="hero__subtitle">
          Buat jadwal wisata personal Anda di Yogyakarta secara otomatis.
          Sistem akan memilih destinasi terbanyak yang bisa dikunjungi dalam
          rentang waktu Anda.
        </p>
        <p className="hero__algo-label">
          Powered by Greedy Algorithm — Activity Selection Problem
        </p>
      </header>

      {/* Input Section */}
      <section className="schedule-input-section">
        <div className="section-header">
          <div className="section-header__icon section-header__icon--input">
            T
          </div>
          <div>
            <h2>Tentukan Waktu Wisata</h2>
            <p>
              Pilih jam berapa Anda mulai dan selesai wisata hari ini
            </p>
          </div>
        </div>
        <ScheduleInput onSubmit={handleSubmit} isLoading={isLoading} />
      </section>

      {/* Result Section */}
      <section className="result-section" ref={resultRef}>
        {result && (
          <>
            <div className="section-header">
              <div className="section-header__icon section-header__icon--result">
                R
              </div>
              <div>
                <h2>Itinerary Anda</h2>
                <p>
                  Jadwal wisata {decimalToTime(result.userStart)} –{" "}
                  {decimalToTime(result.userEnd)}, dihasilkan oleh algoritma Greedy
                </p>
              </div>
            </div>

            <ScheduleResult
              selected={result.selected}
              rejected={result.rejected}
              userStart={result.userStart}
              userEnd={result.userEnd}
            />

            <GanttChart
              selected={result.selected}
              rejected={result.rejected}
              userStart={result.userStart}
              userEnd={result.userEnd}
            />
          </>
        )}

        {!result && (
          <div className="empty-state">
            <div className="empty-state__icon">—</div>
            <h3 className="empty-state__title">
              Belum ada itinerary yang dihasilkan
            </h3>
            <p className="empty-state__text">
              Masukkan jam wisata Anda di atas, lalu klik "Buat Itinerary"
              untuk mendapatkan rekomendasi jadwal.
            </p>
          </div>
        )}
      </section>

      {/* Destinations Grid */}
      <section className="destinations-section">
        <div className="section-header">
          <div className="section-header__icon section-header__icon--destinations">
            D
          </div>
          <div>
            <h2>Daftar Destinasi Wisata</h2>
            <p>
              {destinations.length} destinasi wisata di Yogyakarta yang tersedia
            </p>
          </div>
        </div>
        <div className="destinations-grid">
          {destinations.map((dest) => (
            <DestinationCard key={dest.id} destination={dest} />
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>
          © 2026 Rekomendasi Wisata Yogyakarta —{" "}
          <a
            href="https://en.wikipedia.org/wiki/Activity_selection_problem"
            target="_blank"
            rel="noopener noreferrer"
          >
            Greedy ASP
          </a>
        </p>
      </footer>
    </div>
  );
}
