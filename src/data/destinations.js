/**
 * Data destinasi wisata Yogyakarta
 * Sumber: Untitled1.ipynb (Greedy ASP)
 *
 * Buka/Tutup dalam format desimal (jam)
 * Durasi dalam format desimal (jam)
 */

const destinations = [
  {
    id: 1,
    destinasi: "Tugu Jogja",
    buka: 0.0,
    tutup: 24.0,
    durasi: 0.5,
    lokasi: "Kota Yogyakarta",
    deskripsi:
      "Ikon kota Yogyakarta yang menjadi simbol perjuangan rakyat. Monumen bersejarah ini terletak di persimpangan Jalan Maliboro dan menjadi titik nol kota.",
    gambar:
      "/images/tugu.jpg",
  },
  {
    id: 2,
    destinasi: "Malioboro",
    buka: 9.0,
    tutup: 22.0,
    durasi: 2.5,
    lokasi: "Kota Yogyakarta",
    deskripsi:
      "Jalan legendaris di jantung kota Yogyakarta yang terkenal dengan pusat belanja, kuliner, dan seni budaya. Wajib dikunjungi saat malam hari.",
    gambar:
      "/images/malioboro.jpg",
  },
  {
    id: 3,
    destinasi: "Keraton Jogja",
    buka: 8.0,
    tutup: 14.0,
    durasi: 2.0,
    lokasi: "Kota Yogyakarta",
    deskripsi:
      "Istana resmi Kesultanan Ngayogyakarta Hadiningrat. Tempat tinggal sultan dan pusat kebudayaan Jawa yang masih aktif hingga saat ini.",
    gambar:
      "/images/keraton.jpg",
  },
  {
    id: 4,
    destinasi: "Taman Sari",
    buka: 9.0,
    tutup: 15.0,
    durasi: 1.5,
    lokasi: "Kota Yogyakarta",
    deskripsi:
      "Bekas taman kerajaan Kesultanan Yogyakarta yang dibangun pada abad ke-18. Kompleks bersejarah dengan kolam pemandian dan arsitektur unik.",
    gambar:
      "/images/tamansari.jpg",
  },
  {
    id: 5,
    destinasi: "Benteng Vredeburg",
    buka: 7.30,
    tutup: 16.0,
    durasi: 2.0,
    lokasi: "Kota Yogyakarta",
    deskripsi:
      "Museum benteng peninggalan kolonial Belanda yang kini menjadi museum sejarah perjuangan kemerdekaan Indonesia.",
    gambar:
      "/images/vredeburg.jpg",
  },
  {
    id: 6,
    destinasi: "Museum Sonobudoyo",
    buka: 8.0,
    tutup: 15.30,
    durasi: 1.5,
    lokasi: "Kota Yogyakarta",
    deskripsi:
      "Museum dengan koleksi seni dan budaya Jawa terlengkap. Menampilkan wayang, keris, batik, dan berbagai artefak budaya.",
    gambar:
      "/images/sonobudoyo.jpg",
  },
  {
    id: 7,
    destinasi: "Candi Prambanan",
    buka: 6.0,
    tutup: 17.0,
    durasi: 2.5,
    lokasi: "Sleman",
    deskripsi:
      "Kompleks candi Hindu terbesar di Indonesia dan situs Warisan Dunia UNESCO. Candi Siwa yang menjulang tinggi adalah daya tarik utamanya.",
    gambar:
      "/images/prambanan.jpg",
  },
  {
    id: 8,
    destinasi: "Candi Ratu Boko (Sunset)",
    buka: 6.0,
    tutup: 17.0,
    durasi: 2.0,
    lokasi: "Sleman",
    deskripsi:
      "Situs arkeologi berupa reruntuhan istana di atas bukit. Terkenal dengan pemandangan sunset yang memukau dan panorama Candi Prambanan dari ketinggian.",
    gambar:
      "/images/ratuboko.jpg",
  },
  {
    id: 9,
    destinasi: "Kopi Klotok Kaliurang",
    buka: 7.0,
    tutup: 17.0,
    durasi: 1.5,
    lokasi: "Sleman",
    deskripsi:
      "Warung kopi legendaris di lereng Merapi dengan suasana pedesaan yang asri. Terkenal dengan kopi tubruk dan nasi gudeg-nya.",
    gambar:
      "/images/klotok.jpg",
  },
  {
    id: 10,
    destinasi: "HeHa Sky View",
    buka: 10.0,
    tutup: 22.0,
    durasi: 2.0,
    lokasi: "Gunung Kidul",
    deskripsi:
      "Destinasi wisata modern di perbukitan dengan pemandangan kota Yogyakarta dari ketinggian. Spot foto instagramable dan café dengan view spektakuler.",
    gambar:
      "/images/heha.jpg",
  },
  {
    id: 11,
    destinasi: "Pantai Parangtritis",
    buka: 6.0,
    tutup: 18.0,
    durasi: 2.5,
    lokasi: "Bantul",
    deskripsi:
      "Pantai paling ikonik di Yogyakarta dengan legenda Nyi Roro Kidul. Nikmati sunset, ATV, dan paralayang di pantai selatan ini.",
    gambar:
      "/images/parangritis.png",
  },
  {
    id: 12,
    destinasi: "Gembira Loka Zoo",
    buka: 8.0,
    tutup: 16.0,
    durasi: 3.0,
    lokasi: "Kota Yogyakarta",
    deskripsi:
      "Kebun binatang tertua di Yogyakarta dengan koleksi satwa yang beragam. Cocok untuk wisata edukasi bersama keluarga.",
    gambar:
      "/images/gembiraloka.jpg",
  },
  {
    id: 13,
    destinasi: "Bukit Panguk Kediwung",
    buka: 5.0,
    tutup: 17.0,
    durasi: 1.5,
    lokasi: "Bantul",
    deskripsi:
      "Spot wisata alam di ketinggian dengan pemandangan lautan awan yang spektakuler saat pagi hari. Cocok untuk menikmati sunrise.",
    gambar:
      "/images/bukitpanguk.jpg",
  },
  {
    id: 14,
    destinasi: "Sunrise Kebun Buah Mangunan",
    buka: 5.0,
    tutup: 17.0,
    durasi: 2.0,
    lokasi: "Bantul",
    deskripsi:
      "Kebun buah di perbukitan yang menawarkan sunrise memukau dengan pemandangan Sungai Oya berkelok. Salah satu spot terbaik di Jogja.",
    gambar:
      "/images/mangunan.jpg",
  },
  {
    id: 15,
    destinasi: "Pasar Beringharjo",
    buka: 8.0,
    tutup: 16.0,
    durasi: 1.5,
    lokasi: "Kota Yogyakarta",
    deskripsi:
      "Pasar tradisional tertua dan terbesar di Yogyakarta. Surganya batik, jajanan tradisional, dan oleh-oleh khas Jogja.",
    gambar:
      "/images/beringharjo.jpg",
  },
  {
    id: 16,
    destinasi: "Alun-Alun Kidul",
    buka: 6.0,
    tutup: 23.0,
    durasi: 2.0,
    lokasi: "Kota Yogyakarta",
    deskripsi:
      "Alun-alun di selatan Keraton yang terkenal dengan tradisi 'masangin' – berjalan melewati dua pohon beringin dengan mata tertutup.",
    gambar:
      "/images/alkid.jpg",
  },
  {
    id: 17,
    destinasi: "Bukit Bintang",
    buka: 17.0,
    tutup: 24.0,
    durasi: 1.5,
    lokasi: "Gunung Kidul",
    deskripsi:
      "Spot romantis di malam hari dengan pemandangan gemerlap lampu kota Yogyakarta dari ketinggian. Banyak warung lesehan tersedia.",
    gambar:
      "/images/bukitbintang.jpg",
  },
  {
    id: 18,
    destinasi: "Angkringan Kopi Joss",
    buka: 17.0,
    tutup: 24.0,
    durasi: 1.5,
    lokasi: "Kota Yogyakarta",
    deskripsi:
      "Angkringan legendaris di depan Stasiun Tugu yang terkenal dengan kopi joss – kopi yang dicampur arang panas membara.",
    gambar:
      "/images/kopijos.jpg",
  },
  {
    id: 19,
    destinasi: "Hutan Pinus Mangunan",
    buka: 6.0,
    tutup: 17.30,
    durasi: 1.5,
    lokasi: "Bantul",
    deskripsi:
      "Hutan pinus yang instagramable dengan berbagai spot foto kreatif seperti gardu pandang dan hammock raksasa.",
    gambar:
      "/images/hutanpinus.jpg",
  },
];

export default destinations;
