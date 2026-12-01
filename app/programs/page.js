"use client";

import React, { useState } from "react";

// 1. Data Aktiviti mengikut Tahun (Rujuk Laporan Program 2022, Laporan Aktiviti 2023 & 2024, serta Senarai 2025 & 2026)
const dataProgram = {
  2026: [
    {
      id: 1,
      tajuk: "Kembara Kasih IKHTIAR Foundation – Pattani 2026",
      tarikh: "30 Januari – 1 Februari 2026",
      status: "SELESAI",
      penerangan: "Program Kembara Kasih IKHTIAR Foundation ke Pattani, Thailand merupakan inisiatif kebajikan bagi menyantuni golongan asnaf dan komuniti setempat melalui penyaluran bantuan serta sumbangan. Program ini bertujuan menyemai nilai keprihatinan, persaudaraan dan semangat kemanusiaan merentasi sempadan.",
      images: []
    },
    {
      id: 2,
      tajuk: "Program Kembara Maghfirah IKHTIAR Foundation - Kelantan 2026",
      tarikh: "2026",
      status: "SELESAI",
      penerangan: "Program Kembara Maghfirah IKHTIAR Foundation di Kelantan melibatkan 11 jajahan dengan sasaran membantu 550 keluarga asnaf. Program ini memberi tumpuan kepada pengagihan bantuan keperluan asas bagi meringankan beban golongan yang memerlukan.",
      images: []
    },
    {
      id: 3,
      tajuk: "Majlis Iftar IKHTIAR Foundation",
      tarikh: "13 Mac 2026",
      status: "SELESAI",
      penerangan: "Majlis Iftar IKHTIAR Foundation diadakan bersama anak-anak B40 dan komuniti Orang Asli di SMK Slim, Slim River. Program ini bertujuan berkongsi rezeki, mengeratkan silaturahim dan menyemarakkan semangat kebersamaan sepanjang bulan Ramadan melalui sumbangan 150 pek jamuan.",
      images: []
    },
    {
      id: 4,
      tajuk: "Program Motivasi Kecemerlangan IKHTIAR Foundation",
      tarikh: "11 – 13 September 2026",
      status: "SELESAI",
      penerangan: "Program Motivasi Kecemerlangan IKHTIAR Foundation bersama pelajar Orang Asli di SK Chenein, Sungai Siput, Perak dilaksanakan dengan kerjasama JAKOA Perak dan Grab. Program ini bertujuan memberikan motivasi, meningkatkan keyakinan diri serta menyuntik semangat kepada para pelajar untuk mencapai kecemerlangan dalam pendidikan.",
      images: []
    },
    {
      id: 5,
      tajuk: "Kejohanan Golf Amal IKHTIAR Foundation 2026",
      tarikh: "1 November 2026",
      status: "SELESAI",
      penerangan: "Kejohanan Golf Amal IKHTIAR Foundation 2026 dianjurkan di Nilai Spring Golf and Country Club sebagai platform mengumpul dana bagi menyokong pelaksanaan aktiviti kebajikan dan kemasyarakatan yayasan. Program ini turut membuka ruang kerjasama strategik serta menggalakkan penyertaan masyarakat dalam usaha membantu golongan yang memerlukan.",
      images: []
    }
  ],
  2025: [
    {
      id: 6,
      tajuk: "Projek Pembinaan Surau Jumaat – Kampung Tontolob Liwan, Tambunan, Sabah",
      tarikh: "2025",
      status: "SELESAI",
      penerangan: "Projek ini merupakan inisiatif IKHTIAR Foundation dalam menyediakan kemudahan ibadah kepada masyarakat Kampung Tontolob Liwan. Pembinaan surau Jumaat bertujuan memberi keselesaan kepada penduduk untuk melaksanakan ibadah dan aktiviti keagamaan. Projek ini turut menyumbang kepada pengukuhan ukhuwah komuniti setempat.",
      images: []
    },
    {
      id: 7,
      tajuk: "Majlis Iftar IKHTIAR Foundation Bersama Rumah Amal Raudhatul Jannah, Olak Lempit",
      tarikh: "Ramadan 2025",
      status: "SELESAI",
      penerangan: "Majlis iftar ini dianjurkan bagi menyantuni penghuni Rumah Amal Raudhatul Jannah sempena bulan Ramadan. Program ini menjadi platform berkongsi rezeki, mengeratkan silaturahim dan menyemai nilai keprihatinan terhadap golongan yang memerlukan.",
      images: []
    },
    {
      id: 8,
      tajuk: "Projek Gotong-Royong Memasak Bubur Lambuk IKHTIAR Foundation 2025 – Surau Ar-Rahim, Putrajaya",
      tarikh: "Ramadan 2025",
      status: "SELESAI",
      penerangan: "Program ini melibatkan aktiviti gotong-royong memasak bubur lambuk sempena Ramadan. Inisiatif ini bertujuan memupuk semangat kesukarelawanan, kerjasama dan kebersamaan dalam kalangan sukarelawan serta komuniti setempat.",
      images: []
    },
    {
      id: 9,
      tajuk: "Kembara Maghfirah IKHTIAR Foundation Sabah Bumi Di Bawah Bayu 2025",
      tarikh: "2025",
      status: "SELESAI",
      penerangan: "Program ini merupakan misi kebajikan dan kemasyarakatan IKHTIAR Foundation di Sabah. Ia bertujuan mendekati komuniti setempat, menyampaikan manfaat kepada golongan memerlukan serta memperkukuh semangat persaudaraan dan kesukarelawanan.",
      images: []
    },
    {
      id: 10,
      tajuk: "Majlis Hari Raya Aidilfitri IKHTIAR Foundation 2025",
      tarikh: "Aidilfitri 2025",
      status: "SELESAI",
      penerangan: "Majlis ini dianjurkan bagi meraikan sambutan Aidilfitri bersama ahli, sukarelawan dan rakan strategik IKHTIAR Foundation. Program ini menjadi ruang mengeratkan silaturahim, memupuk semangat kekeluargaan dan menghargai sumbangan semua pihak.",
      images: []
    },
    {
      id: 11,
      tajuk: "Program Kembara Qurban IKHTIAR Foundation: Perak 2025",
      tarikh: "7 – 8 Jun 2025",
      status: "SELESAI",
      penerangan: "Program ini dilaksanakan bersempena sambutan Hari Raya Aidiladha dengan memberi tumpuan kepada ibadah korban dan aktiviti kebajikan. Inisiatif ini bertujuan menyebarkan manfaat kepada masyarakat serta menyemai nilai pengorbanan, keikhlasan dan perkongsian rezeki.",
      images: Array.from({ length: 8 }, (_, i) =>
        encodeURI(`/programs/2025/korban ${i + 1}.jpg`)
      )
    },
    {
      id: 12,
      tajuk: "Program Kembara Kasih IKHTIAR Foundation: Kampung Orang Asli Selaor dan Kampung Orang Asli Sungai Tiang, Gerik",
      tarikh: "1 – 3 Ogos 2025",
      status: "SELESAI",
      penerangan: "Program ini merupakan inisiatif menyantuni komuniti Orang Asli di Gerik, Perak. Pelaksanaannya bertujuan mendekati masyarakat setempat, menyampaikan bantuan kebajikan dan memupuk semangat kemanusiaan serta keprihatinan terhadap komuniti pedalaman.",
      images: []
    },
    {
      id: 13,
      tajuk: "Program Love Our Turtles: IKHTIAR Foundation Call To Action 2025",
      tarikh: "15 Ogos – 14 September 2025",
      status: "SELESAI",
      penerangan: "Program ini memberi fokus kepada kesedaran dan pemeliharaan penyu serta kelestarian ekosistem marin di Pulau Pinang. Inisiatif ini bertujuan menggalakkan penglibatan masyarakat dalam usaha melindungi hidupan marin dan memupuk tanggungjawab bersama terhadap alam sekitar.",
      images: []
    }
  ],
  2024: [
    {
      id: 14,
      tajuk: "Kejohanan Golf Amal IKHTIAR Foundation",
      tarikh: "2 Mac 2024",
      status: "SELESAI",
      penerangan: "Diadakan di Kota Seriemas Golf & Country Club sebagai platform mencari dana buat IKHTIAR Foundation, disertai lebih 80 peserta termasuk rakan strategik serta sesi cabutan bertuah.",
      images: Array.from({ length: 4 }, (_, i) =>
        encodeURI(`/programs/2024/KEJOHANAN GOLF AMAL IKHTIAR FOUNDATION ${i + 1}.png`)
      )
    },
    {
      id: 15,
      tajuk: "Kembara Maghfirah IKHTIAR Foundation: Perak 2024",
      tarikh: "22 – 24 Mac 2024",
      status: "SELESAI",
      penerangan: "Melibatkan 50 orang sukarelawan dari Putrajaya, Selangor, Kuala Lumpur, Perak dan Pahang serta kerjasama strategik Pejabat SUK Perak, Yayasan Perak, BSMM dan ONEXOX, menyantuni 400 keluarga asnaf sempena Ramadan dan Syawal.",
      images: Array.from({ length: 4 }, (_, i) =>
        encodeURI(`/programs/2024/KEMBARA MAGHFIRAH IKHTIAR FOUNDATION ${i + 1}.png`)
      )
    },
    {
      id: 16,
      tajuk: "Program Ibadah Qurban IKHTIAR Foundation - Yayasan Pahang 2024",
      tarikh: "19 – 20 Jun 2024",
      status: "SELESAI",
      penerangan: "Diadakan di Masjid Sultan Hj. Ahmad Shah, Felda Sungai Koyan, Kuala Lipis, Pahang dengan kerjasama Yayasan Pahang sempena Aidiladha, mengagihkan daging qurban kepada 700 buah keluarga asnaf serta Peraduan Mewarna Aidiladha oleh IFSignora.",
      images: Array.from({ length: 9 }, (_, i) =>
        encodeURI(`/programs/2024/PROGRAM IBADAH QURBAN ${i + 1}.png`)
      )
    }
  ],
  2023: [
    {
      id: 17,
      tajuk: "Kembara Asnaf IKHTIAR Foundation: Satun 2023",
      tarikh: "13 – 15 Januari 2023",
      status: "SELESAI",
      penerangan: "Program bantuan luar negara di Pulau Puju Tammalang, Satun, Thailand bersama 40 sukarelawan IF serta penyampaian kotak makanan kepada 100 keluarga asnaf di Perlis dan 100 keluarga asnaf di Satun.",
      images: Array.from({ length: 6 }, (_, i) =>
        encodeURI(`/programs/2023/KEMBARA ASNAF ${i + 1}.png`)
      )
    },
    {
      id: 18,
      tajuk: "Kembara Maghfirah IKHTIAR Foundation: Pahang 2023",
      tarikh: "6 – 9 April 2023",
      status: "SELESAI",
      penerangan: "Kerjasama strategik bersama Yayasan Pahang dan 50 sukarelawan merangkumi 10 daerah di Pahang, menyantuni 550 keluarga asnaf, program 'Shopping Raya' anak asnaf serta agihan keperluan asas dan juadah berbuka kepada gelandangan di Kuantan.",
      images: Array.from({ length: 8 }, (_, i) =>
        encodeURI(`/programs/2023/KEMBARA MAGHFIRAH ${i + 1}.png`)
      )
    },
    {
      id: 19,
      tajuk: "Program Memasak Bubur Lambuk Baitul Barokah Wal Mahabbah",
      tarikh: "16 April 2023",
      status: "SELESAI",
      penerangan: "Memasak tiga kawah bubur lambuk di Rumah Anak-Anak Yatim Baitul Barokah Wal Mahabbah, Sepang, dan mengagihkan 800 bekas ke masjid, surau, pusat tahfiz sekitar Sepang, Dengkil, Jenderam, Olak Lempit, Cyberjaya dan Putrajaya serta Hospital Putrajaya dan Balai Polis Dengkil.",
      images: Array.from({ length: 8 }, (_, i) =>
        encodeURI(`/programs/2023/PROGRAM MEMASAK BUBUR LAMBUK ${i + 1}.png`)
      )
    },
    {
      id: 20,
      tajuk: "Program Ibadah Qurban IKHTIAR Foundation - KETENGAH: Dungun 2023",
      tarikh: "30 Jun 2023",
      status: "SELESAI",
      penerangan: "Diadakan di Masjid Bandar Al-Muktafi Billah Shah, Dungun, Terengganu bersama hampir 100 sukarelawan, mengagihkan 600 kotak makanan serta 450 kg daging qurban kepada 450 keluarga asnaf, ibu tunggal dan OKU, selain Peraduan Mewarna Aidiladha.",
      images: Array.from({ length: 10 }, (_, i) =>
        encodeURI(`/programs/2023/PROGRAM IBADAH QURBAN IKHTIAR FOUNDATION - KETENGAH ${i + 1}.png`)
      )
    },
    {
      id: 21,
      tajuk: "Program Kunjung Kasih IF: Bario 2023",
      tarikh: "22 – 27 November 2023",
      status: "SELESAI",
      penerangan: "Menyantuni 100 keluarga di Bario, Sarawak bersama sesi motivasi 130 pelajar SMK Bario, praktikal dan sumbangan kit pengurusan jenazah, Kenduri Rakyat dengan sembelihan kerbau serta pembaharuan dewan dan surau Bario.",
      images: Array.from({ length: 6 }, (_, i) =>
        encodeURI(`/programs/2023/PROGRAM KUNJUNG KASIH IF ${i + 1}.png`)
      )
    },
    {
      id: 22,
      tajuk: "Program Sumbangan Solidariti Palestin",
      tarikh: "20 Disember 2023",
      status: "SELESAI",
      penerangan: "Penyerahan sumbangan Tabung Palestin sebanyak RM300 daripada sukarelawan IKHTIAR Foundation kepada Encik Muhammad Nadir Al-Nuri bin Kamaruzaman daripada Persatuan Cinta Ghaza Malaysia.",
      images: Array.from({ length: 2 }, (_, i) =>
        encodeURI(`/programs/2023/SUMBANGAN PROGRAM SOLIDARITI PALESTIN ${i + 1}.png`)
      )
    }
  ],
  2022: [
    {
      id: 23,
      tajuk: "Program Bantuan Pasca Banjir IKHTIAR Foundation 3.0: Kampung Pasir Besar, Gemas, Negeri Sembilan",
      tarikh: "15 – 16 Januari 2022",
      status: "SELESAI",
      penerangan: "Membantu golongan sasaran terkesan banjir dengan penglibatan 70 sukarelawan dan 14 rakan strategik, memberi manfaat kepada 200 buah keluarga serta tajaan bakul makanan, peralatan mencuci dan sajian sukarelawan.",
      images: Array.from({ length: 12 }, (_, i) =>
        encodeURI(`/programs/2022/PROGRAM BANTUAN PASCA BANJIR IKHTIAR FOUNDATION 3.0 ${i + 1}.png`)
      )
    },
    {
      id: 24,
      tajuk: "Kembara Maghfirah IKHTIAR Foundation: Balik Pulau, Pulau Pinang",
      tarikh: "22 – 24 April 2022",
      status: "SELESAI",
      penerangan: "Program sempena Ramadan dan Syawal bersama 46 pejuang/sukarelawan IF dan rakan strategik, menyantuni 300 buah keluarga (golongan miskin, OKU, warga emas dan ibu tunggal), Yayasan Al-Filfilani, serta sumbangan pek makanan dan kit pemula Projek Gerobok di masjid.",
      images: Array.from({ length: 13 }, (_, i) =>
        encodeURI(`/programs/2022/PROGRAM KEMBARA MAGHFIRAH ${i + 1}.png`)
      )
    }
  ]
};

export default function ProgramPage() {
  const senaraiTahun = [2026, 2025, 2024, 2023, 2022];
  const [tahunAktif, setTahunAktif] = useState(2026);
  const [selectedImage, setSelectedImage] = useState(null); // Untuk fungsi Popup
  const [bukaSemuaFoto, setBukaSemuaFoto] = useState({});

  const bukaSemua = (id) => {
    setBukaSemuaFoto((prev) => ({ ...prev, [id]: true }));
  };

  // Komponen Kecil untuk Navigasi Tab Tahun (Boleh diguna di atas & bawah)
  const TabsTahun = () => (
    <div className="flex flex-wrap justify-center items-center gap-2 sm:gap-4 my-8 border-b border-t border-gray-200 py-3 bg-gray-50 rounded-lg">
      {senaraiTahun.map((tahun) => (
        <button
          key={tahun}
          onClick={() => setTahunAktif(tahun)}
          className={`px-4 py-1.5 rounded-full font-medium text-sm transition-all ${
            tahunAktif === tahun
              ? "bg-red-600 text-white shadow-md"
              : "text-gray-600 hover:bg-gray-200"
          }`}
        >
          Aktiviti {tahun}
        </button>
      ))}
    </div>
  );

  return (
    <div className="min-h-screen bg-white text-gray-800 pb-12">
      {/* Header Banner */}
      <div className="bg-black text-white text-center py-16 px-4">
        <span className="bg-red-900/50 text-red-400 text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full border border-red-700">
          JEJAK KHIDMAT
        </span>
        <h1 className="text-4xl font-extrabold mt-3">Program &amp; Aktiviti</h1>
        <p className="text-gray-400 max-w-xl mx-auto mt-2 text-sm">
          Sorotan laporan ringkas serta garis masa pelaksanaan program kebajikan yang telah dijayakan hasil sumbangan berterusan para dermawan.
        </p>
      </div>

      <div className="max-w-4xl mx-auto px-4 mt-6">
        {/* TAB TAHUN (ATAS) */}
        <TabsTahun />

        {/* Senarai Garis Masa Kandungan */}
        <div className="relative border-l-2 border-red-500 ml-4 md:ml-6 space-y-12 my-10">
          {dataProgram[tahunAktif] && dataProgram[tahunAktif].length > 0 ? (
            dataProgram[tahunAktif].map((prog, index) => {
              const semuaFoto = Array.isArray(prog.images) ? prog.images : [];
              const isExpanded = !!bukaSemuaFoto[prog.id];
              const dipaparkan = isExpanded ? semuaFoto : semuaFoto.slice(0, 10);

              return (
                <div key={prog.id} className="relative pl-8 md:pl-10">
                  {/* Penunjuk Bulatan Nombor */}
                  <span className="absolute -left-3.5 top-1 bg-white border-2 border-red-500 text-red-600 rounded-full w-7 h-7 flex items-center justify-center text-xs font-bold shadow-sm">
                    {index + 1}
                  </span>

                  {/* Kad Kandungan */}
                  <div className="bg-white border border-gray-100 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start flex-wrap gap-2 mb-3">
                      <div>
                        <h3 className="text-lg font-bold text-gray-900">{prog.tajuk}</h3>
                        <span className="text-xs text-gray-400 font-medium">{prog.tarikh}</span>
                      </div>
                      <span className="bg-green-100 text-green-700 text-xs font-bold px-2.5 py-1 rounded-md">
                        {prog.status}
                      </span>
                    </div>

                    <p className="text-gray-600 text-sm mb-5 leading-relaxed">{prog.penerangan}</p>

                    {/* MINI IMAGE CAROUSEL / GRID BARIS GAMBAR (Ada Scrollbar Jika > 5 Gambar) */}
                    <div className="mt-4">
                      <p className="text-xs font-semibold text-gray-400 mb-2 uppercase tracking-wider">
                        Galeri Foto (Sila klik untuk besarkan):
                      </p>

                      {dipaparkan.length > 0 ? (
                        <>
                          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-gray-300">
                            {dipaparkan.map((imgUrl, imgIdx) => (
                              <div 
                                key={imgIdx} 
                                onClick={() => setSelectedImage(imgUrl)}
                                className="relative min-w-[100px] h-[70px] md:min-w-[120px] md:h-[80px] rounded-lg overflow-hidden cursor-pointer border border-gray-200 hover:scale-105 hover:border-red-500 transition-all shadow-sm flex-shrink-0"
                              >
                                <img 
                                  src={imgUrl} 
                                  alt={`${prog.tajuk} - Gambar ${imgIdx + 1}`} 
                                  className="w-full h-full object-cover"
                                />
                              </div>
                            ))}
                          </div>

                          {semuaFoto.length > 10 && !isExpanded && (
                            <button
                              type="button"
                              onClick={() => bukaSemua(prog.id)}
                              className="mt-2 text-xs font-semibold text-red-600 hover:underline focus:outline-none"
                            >
                              Lihat semua gambar
                            </button>
                          )}
                        </>
                      ) : (
                        <p className="text-xs text-gray-400 italic">Gambar untuk aktiviti ini belum dimuat naik.</p>
                      )}
                    </div>

                  </div>
                </div>
              );
            })
          ) : (
            <p className="text-center text-gray-400 py-10">Tiada rekod program ditemui untuk tahun ini.</p>
          )}
        </div>

        {/* TAB TAHUN (BAWAH) */}
        <TabsTahun />
      </div>

      {/* POPUP MODAL LIGHTBOX (Sama konsep macam popup QR Code kelmanin) */}
      {selectedImage && (
        <div 
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 transition-opacity duration-300"
          onClick={() => setSelectedImage(null)} // Klik luar untuk tutup
        >
          <div 
            className="relative max-w-3xl w-full bg-white p-2 rounded-2xl shadow-2xl animate-in fade-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()} // Mengelakkan modal tertutup bila klik dalam gambar
          >
            {/* Butang Tutup (Pangkah) */}
            <button 
              onClick={() => setSelectedImage(null)}
              className="absolute -top-12 right-0 bg-white/20 text-white hover:bg-white/40 hover:text-white rounded-full p-2 text-sm font-bold transition-all"
            >
              ✕ Tutup
            </button>
            
            {/* Gambar Besar */}
            <div className="rounded-xl overflow-hidden bg-gray-100 max-h-[75vh] flex items-center justify-center">
              <img 
                src={selectedImage} 
                alt="Paparan Besar" 
                className="w-full h-auto max-h-[75vh] object-contain mx-auto"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}