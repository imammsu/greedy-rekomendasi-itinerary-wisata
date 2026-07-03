import { decimalToTime } from "../utils/greedyAlgorithm";

export default function ScheduleResult({ selected, rejected, userStart, userEnd }) {
  if (!selected || selected.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-state__icon">—</div>
        <h3 className="empty-state__title">
          Tidak ada destinasi yang cocok
        </h3>
        <p className="empty-state__text">
          Coba ubah rentang waktu wisata Anda untuk mendapatkan hasil.
        </p>
      </div>
    );
  }

  const totalDuration = selected.reduce(
    (sum, s) => sum + (s.keluar - s.masuk),
    0
  );

  return (
    <div>
      {/* Summary Cards */}
      <div className="result-summary">
        <div className="result-summary__card">
          <div className="result-summary__value result-summary__value--selected">
            {selected.length}
          </div>
          <div className="result-summary__label">Destinasi Terpilih</div>
        </div>
        <div className="result-summary__card">
          <div className="result-summary__value result-summary__value--rejected">
            {rejected.length}
          </div>
          <div className="result-summary__label">Destinasi Ditolak</div>
        </div>
        <div className="result-summary__card">
          <div className="result-summary__value result-summary__value--time">
            {totalDuration.toFixed(1)} jam
          </div>
          <div className="result-summary__label">Total Durasi Wisata</div>
        </div>
        <div className="result-summary__card">
          <div className="result-summary__value result-summary__value--time">
            {decimalToTime(userStart)} – {decimalToTime(userEnd)}
          </div>
          <div className="result-summary__label">Rentang Waktu</div>
        </div>
      </div>

      {/* Selected Destinations — Table Style */}
      <div className="schedule-table-wrapper">
        <div className="schedule-table-header">
          <span className="schedule-table-header__title">Jadwal Kunjungan</span>
          <span className="schedule-table-header__count schedule-table-header__count--selected">
            {selected.length} destinasi
          </span>
        </div>

        {selected.map((item, index) => (
          <div key={item.id}>
            <div className="schedule-row">
              <div className="schedule-row__order schedule-row__order--selected">
                {index + 1}
              </div>
              <div className="schedule-row__info">
                <span className="schedule-row__name">{item.destinasi}</span>
                <div className="schedule-row__meta">
                  <span className="schedule-row__meta-item">{item.lokasi}</span>
                  <span className="schedule-row__meta-item">{item.durasi} jam</span>
                </div>
              </div>
              <div className="schedule-row__time-badge schedule-row__time-badge--selected">
                {decimalToTime(item.masuk)} – {decimalToTime(item.keluar)}
              </div>
            </div>
            {index < selected.length - 1 && (
              <div className="schedule-connector">
                <div className="schedule-connector__line" />
                <span className="schedule-connector__label">
                  Selanjutnya
                </span>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Rejected Destinations */}
      {rejected.length > 0 && (
        <div className="schedule-table-wrapper">
          <div className="schedule-table-header">
            <span className="schedule-table-header__title">Destinasi Ditolak</span>
            <span className="schedule-table-header__count schedule-table-header__count--rejected">
              {rejected.length} destinasi
            </span>
          </div>

          {rejected.map((item) => (
            <div className="schedule-row" key={item.id}>
              <div className="schedule-row__order schedule-row__order--rejected">
                ✗
              </div>
              <div className="schedule-row__info">
                <span className="schedule-row__name">{item.destinasi}</span>
                <div className="schedule-row__meta">
                  <span className="schedule-row__meta-item">{item.lokasi}</span>
                  <span className="schedule-row__meta-item">
                    {decimalToTime(item.masuk)} – {decimalToTime(item.keluar)}
                  </span>
                </div>
                {item.alasan && (
                  <span className="schedule-row__reason">{item.alasan}</span>
                )}
              </div>
              <div className="schedule-row__time-badge schedule-row__time-badge--rejected">
                {decimalToTime(item.masuk)} – {decimalToTime(item.keluar)}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
