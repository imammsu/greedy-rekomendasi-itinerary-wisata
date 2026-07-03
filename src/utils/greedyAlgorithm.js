/**
 * Greedy Activity Selection Problem (ASP) Algorithm
 * Ported from Untitled1.ipynb
 *
 * Algorithm:
 * 1. Filter destinations that fit within the user's time window
 * 2. Sort candidates by earliest completion time (greedy strategy)
 * 3. Greedily select non-overlapping activities
 */

/**
 * Convert decimal hours to HH:MM string
 * @param {number} decimal - time in decimal hours (e.g., 14.5)
 * @returns {string} formatted time string (e.g., "14:30")
 */
export function decimalToTime(decimal) {
  const hours = Math.floor(decimal);
  const minutes = Math.round((decimal - hours) * 60);
  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
}

/**
 * Convert HH:MM string to decimal hours
 * @param {string} timeStr - time string (e.g., "14:30")
 * @returns {number} decimal hours (e.g., 14.5)
 */
export function timeToDecimal(timeStr) {
  const [hours, minutes] = timeStr.split(":").map(Number);
  return hours + minutes / 60;
}

/**
 * Run the Greedy ASP algorithm
 * @param {Array} destinations - array of destination objects
 * @param {number} userStart - user start time in decimal
 * @param {number} userEnd - user end time in decimal
 * @returns {{ selected: Array, rejected: Array, logs: Array }}
 */
export function greedyASP(destinations, userStart, userEnd) {
  const logs = [];

  // Step 1: Filter — only keep destinations that can possibly fit
  logs.push({
    type: "header",
    message: `LANGKAH 1: FILTER KANDIDAT`,
    detail: `Memfilter destinasi yang bisa dikunjungi antara ${decimalToTime(userStart)} - ${decimalToTime(userEnd)}`,
  });

  const candidates = destinations.filter((d) => {
    const estimasiMasuk = Math.max(userStart, d.buka);
    const estimasiKeluar = estimasiMasuk + d.durasi;
    const valid = estimasiKeluar <= d.tutup && estimasiKeluar <= userEnd;

    logs.push({
      type: valid ? "pass" : "fail",
      message: `${d.destinasi}: Masuk ${decimalToTime(estimasiMasuk)}, Keluar ${decimalToTime(estimasiKeluar)} → ${valid ? "✓ Lolos" : "✗ Tidak lolos"}`,
      detail: valid
        ? undefined
        : estimasiKeluar > d.tutup
          ? "Melebihi jam tutup tempat wisata"
          : "Melebihi batas jam luang Anda",
    });

    return valid;
  });

  // Step 2: Sort by earliest finish time (greedy criterion)
  logs.push({
    type: "header",
    message: `LANGKAH 2: SORTING GREEDY`,
    detail: `Mengurutkan ${candidates.length} kandidat berdasarkan waktu selesai tercepat`,
  });

  const sorted = [...candidates].sort((a, b) => {
    const endA = Math.max(userStart, a.buka) + a.durasi;
    const endB = Math.max(userStart, b.buka) + b.durasi;
    return endA - endB;
  });

  // Step 3: Greedy selection — pick activities that don't overlap
  logs.push({
    type: "header",
    message: `LANGKAH 3: SELEKSI GREEDY O(n)`,
    detail: `Syarat (Feasible): Waktu Selesai ≤ Jam Tutup & ≤ Jam Pulang User`,
  });

  const selected = [];
  const rejected = [];
  let currentTime = userStart;

  for (const place of sorted) {
    const mulaiKunjung = Math.max(currentTime, place.buka);
    const selesaiKunjung = mulaiKunjung + place.durasi;

    if (selesaiKunjung <= place.tutup && selesaiKunjung <= userEnd) {
      logs.push({
        type: "selected",
        message: `✅ ${place.destinasi}`,
        detail: `Masuk: ${decimalToTime(mulaiKunjung)}, Keluar: ${decimalToTime(selesaiKunjung)} — DIPILIH`,
      });

      selected.push({
        ...place,
        masuk: mulaiKunjung,
        keluar: selesaiKunjung,
      });

      currentTime = selesaiKunjung;
    } else {
      let alasan = "";
      if (selesaiKunjung > place.tutup) {
        alasan = "Kunjungan akan melebihi jam tutup tempat wisata";
      } else {
        alasan = "Melebihi batas jam luang Anda";
      }

      logs.push({
        type: "rejected",
        message: `X ${place.destinasi}`,
        detail: `Masuk: ${decimalToTime(mulaiKunjung)}, Keluar: ${decimalToTime(selesaiKunjung)} — DITOLAK (${alasan})`,
      });

      rejected.push({
        ...place,
        masuk: mulaiKunjung,
        keluar: selesaiKunjung,
        alasan,
      });
    }
  }

  logs.push({
    type: "summary",
    message: `Ringkasan: ${selected.length} destinasi berhasil masuk itinerary personal Anda.`,
  });

  return { selected, rejected, logs };
}
