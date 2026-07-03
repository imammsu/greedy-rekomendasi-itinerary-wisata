import { decimalToTime } from "../utils/greedyAlgorithm";

export default function DestinationCard({ destination }) {
  const { destinasi, buka, tutup, durasi, lokasi, deskripsi, gambar } =
    destination;

  return (
    <div className="destination-card">
      <div className="destination-card__image-wrapper">
        <img
          className="destination-card__image"
          src={gambar}
          alt={destinasi}
          loading="lazy"
        />
        <span className="destination-card__location-badge">{lokasi}</span>
      </div>
      <div className="destination-card__body">
        <h3 className="destination-card__name">{destinasi}</h3>
        <p className="destination-card__desc">{deskripsi}</p>
        <div className="destination-card__meta">
          <span className="destination-card__tag destination-card__tag--open">
            Buka {decimalToTime(buka)}
          </span>
          <span className="destination-card__tag destination-card__tag--close">
            Tutup {decimalToTime(tutup)}
          </span>
          <span className="destination-card__tag destination-card__tag--duration">
            {durasi} jam
          </span>
        </div>
      </div>
    </div>
  );
}
