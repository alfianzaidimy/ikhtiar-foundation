"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [posterSlide, setPosterSlide] = useState(0);
  const [selectedImage, setSelectedImage] = useState(null);

  const slides = [
    "/main_banner_1.jpg",
    "/main_banner_2.jpg",
    "/main_banner_3.jpg",
  ];

  // Fail berada di dalam folder `public/` dengan sambungan `.jpeg`
  const posterLepas2026 = [
    {
      src: "/2026_event_1.jpeg",
      tajuk: "Poster Program 2026 #1",
      catatan: "Arkib Poster Sepanjang Tahun 2026",
    },
    {
      src: "/2026_event_2.jpeg",
      tajuk: "Poster Program 2026 #2",
      catatan: "Arkib Poster Sepanjang Tahun 2026",
    },
    {
      src: "/2026_event_3.jpeg",
      tajuk: "Poster Program 2026 #3",
      catatan: "Arkib Poster Sepanjang Tahun 2026",
    },
    {
      src: "/2026_event_4.jpeg",
      tajuk: "Poster Program 2026 #4",
      catatan: "Arkib Poster Sepanjang Tahun 2026",
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 5000);
    return () => clearInterval(timer);
  }, [currentSlide]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const nextPoster = () => {
    setPosterSlide((prev) => (prev + 1) % posterLepas2026.length);
  };

  const prevPoster = () => {
    setPosterSlide((prev) => (prev - 1 + posterLepas2026.length) % posterLepas2026.length);
  };

  return (
    <div className="bg-white min-h-screen">
      
      {/* 1. Hero Section dengan Image Slider Interaktif */}
      <section className="relative bg-zinc-950 text-white overflow-hidden py-24 lg:py-32 min-h-[500px] lg:min-h-[600px] flex items-center">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 w-full h-full bg-cover bg-center transition-opacity duration-1000 ease-in-out ${
              index === currentSlide ? "opacity-20" : "opacity-0"
            }`}
            style={{ backgroundImage: `url('${slide}')` }}
          />
        ))}

        <div className="absolute inset-0 bg-gradient-to-r from-zinc-950/70 via-zinc-950/30 to-transparent"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="max-w-3xl">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-red-600/10 text-red-500 border border-red-500/20 tracking-wider uppercase mb-6 backdrop-blur-sm">
              Ikhtiar Foundation Malaysia
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-none mb-6 drop-shadow-lg">
              Meneruskan Tradisi <br />
              <span className="text-red-600">&quot;Hidup Untuk Memberi&quot;</span>
            </h1>
            <p className="text-lg sm:text-xl text-gray-300 font-normal leading-relaxed mb-10 max-w-2xl drop-shadow">
              Kami berdiri di atas inisiatif &quot;usaha&quot; (IKHTIAR) untuk membina instrumen bermakna dalam meringankan bebanan isu sosial dan menyantuni golongan asnaf di dalam serta luar negara.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-6 py-3.5 border border-transparent text-base font-semibold rounded-lg text-white bg-red-600 hover:bg-red-700 active:bg-red-800 transition-all shadow-md text-center z-20"
              >
                Sumbang Sekarang
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center justify-center px-6 py-3.5 border border-zinc-700 hover:border-gray-500 text-base font-semibold rounded-lg text-gray-300 hover:text-white bg-zinc-900/50 hover:bg-zinc-900 transition-all text-center z-20"
              >
                Mengenai Kami
              </Link>
            </div>
          </div>
        </div>

        <button
          onClick={prevSlide}
          className="hidden md:flex absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 items-center justify-center rounded-full bg-zinc-900/50 hover:bg-red-600 border border-zinc-800 text-white transition-colors focus:outline-none"
          aria-label="Slaid Kiri"
        >
          &larr;
        </button>
        <button
          onClick={nextSlide}
          className="hidden md:flex absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 items-center justify-center rounded-full bg-zinc-900/50 hover:bg-red-600 border border-zinc-800 text-white transition-colors focus:outline-none"
          aria-label="Slaid Kanan"
        >
          &rarr;
        </button>

        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                index === currentSlide ? "w-6 bg-red-600" : "w-1.5 bg-zinc-600 hover:bg-zinc-400"
              }`}
              aria-label={`Pergi ke slaid ${index + 1}`}
            />
          ))}
        </div>
      </section>

      {/* 2. Pengenalan & Objektif */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-4">
            <h2 className="text-xs font-bold text-red-600 tracking-widest uppercase">
              Platform Kebajikan Global
            </h2>
            <p className="text-3xl font-extrabold text-zinc-900 tracking-tight leading-tight">
              Inisiatif Bermakna Untuk Meringankan Beban Sosial
            </p>
            <p className="text-gray-600 leading-relaxed text-sm">
              IKHTIAR Foundation diwujudkan dengan berasaskan kepada inisiatif usaha nyata bagi mewujudkan sebuah instrumen penting untuk membantu mengurangkan bebanan isu sosial secara inklusif dan global.
            </p>
          </div>

          <div className="lg:col-span-7 bg-zinc-50 border border-gray-100 rounded-2xl p-8 sm:p-10 shadow-sm relative">
            <div className="absolute top-6 right-6 text-red-100">
              <svg className="w-16 h-16 fill-current" viewBox="0 0 24 24">
                <path d="M13 14.725c0-5.141 3.892-10.519 10-11.725l.984 2.126c-2.215.835-4.161 3.735-4.23 7.004h4.246v8.87h-11v-6.275zm-13 0c0-5.141 3.892-10.519 10-11.725l.984 2.126c-2.215.835-4.161 3.735-4.23 7.004h4.246v8.87h-11v-6.275z" />
              </svg>
            </div>
            <div className="relative z-10 space-y-6">
              <div className="border-l-4 border-red-600 pl-4">
                <p className="text-sm italic text-gray-700 font-medium leading-relaxed">
                  &quot;Sesiapa yang melepaskan salah satu kesusahan dunia daripada seorang Mukmin, maka Allah akan melepaskan salah satu kesusahan pada hari kiamat daripadanya. Sesiapa memudahkan orang yang sedang dilanda kesulitan, maka Allah akan memudahkannya di dunia dan akhirat.&quot;
                </p>
                <span className="block mt-2 text-xs font-bold text-gray-500 uppercase tracking-wider">
                  — Hadis Riwayat Muslim No. 2699
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Kalendar Program Terkini: Aktiviti Akan Datang Bersama Galeri Poster */}
      <section className="bg-red-50/50 py-20 border-t border-red-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-xs font-bold text-red-600 tracking-widest uppercase mb-3">
              Kalendar Program Terkini
            </h2>
            <p className="text-3xl font-extrabold text-zinc-900 tracking-tight">
              Aktiviti Akan Datang
            </p>
            <p className="text-gray-600 text-sm mt-3">
              Sertai dan ikuti perkembangan misi bantuan kebajikan kami yang seterusnya.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            {/* PROGRAM: KEMBARA MAGHFIRAH TERENGGANU 2027 */}
            <div className="bg-white border border-sky-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all grid grid-cols-1 lg:grid-cols-12 gap-0">
              
              {/* Bahagian Kiri: Visual / Info Utama */}
              <div className="lg:col-span-5 bg-sky-950 text-white p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(245,158,11,0.25),transparent_55%)]" />
                <div className="relative z-10 space-y-4">
                  <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-amber-400/20 text-amber-300 border border-amber-400/30 uppercase tracking-wider">
                    Misi Bantuan Asnaf
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-snug">
                    Kembara Maghfirah IKHTIAR Foundation: Terengganu Darul Iman 2027
                  </h3>
                  <p className="text-sky-100/85 text-sm leading-relaxed">
                    Salurkan sumbangan anda bagi menjayakan agihan bantuan kepada 400 keluarga asnaf di seluruh Terengganu.
                  </p>
                </div>

                <div className="relative z-10 pt-8 mt-8 border-t border-sky-900 space-y-2">
                  <div className="flex items-center gap-2 text-xs text-amber-300 font-semibold uppercase tracking-wider">
                    <span>Anjuran: IKHTIAR Foundation</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-sky-200/80">
                    <span>* Nota: 1 Kotak = RM150.00</span>
                  </div>
                </div>
              </div>

              {/* Bahagian Kanan: Butiran Acara & Poster */}
              <div className="lg:col-span-7 p-8 sm:p-10 flex flex-col justify-between space-y-6">
                <div className="space-y-6">
                  <h4 className="text-xs font-bold text-gray-400 tracking-widest uppercase">
                    Maklumat Pelaksanaan &amp; Sumbangan
                  </h4>
                  
                  <div className="space-y-4">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-lg bg-sky-50 text-sky-700 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 font-medium">Tarikh Kembara</p>
                        <p className="text-base font-bold text-zinc-900">26 – 28 Februari 2027</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-lg bg-sky-50 text-sky-700 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 font-medium">Sasaran Bantuan</p>
                        <p className="text-base font-bold text-zinc-900">400 Keluarga Asnaf Seluruh Terengganu</p>
                        <p className="text-xs text-amber-700 font-semibold">Nota: 1 Kotak RM150.00</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-lg bg-sky-50 text-sky-700 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 font-medium">Salurkan Sumbangan Anda Ke</p>
                        <p className="text-sm font-bold text-zinc-900">Bank Rakyat: <span className="text-red-600 font-mono">11-0194685-2</span></p>
                        <p className="text-xs text-sky-800 font-semibold">Ref: KMIFGANU</p>
                      </div>
                    </div>

                    <div className="pt-2">
                      <p className="text-xs font-semibold text-gray-400 mb-2 uppercase tracking-wider">
                        Poster Kembara (Sila klik untuk besarkan):
                      </p>
                      <div className="flex gap-2">
                        <div 
                          onClick={() => setSelectedImage("/kembaraz.jpeg")}
                          className="relative min-w-[120px] h-[80px] rounded-lg overflow-hidden cursor-pointer border border-sky-200 hover:scale-105 hover:border-sky-500 transition-all shadow-sm"
                        >
                          <img 
                            src="/kembaraz.jpeg" 
                            alt="Poster Kembara Maghfirah Terengganu 2027" 
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <span className="text-xs text-gray-500 italic">
                    - Sumbangan anda membantu menyantuni 400 keluarga asnaf di Terengganu.
                  </span>
                  <Link
                    href="/contact"
                    className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 text-sm font-semibold rounded-lg text-white bg-sky-700 hover:bg-sky-800 transition-all shadow-sm"
                  >
                    Salurkan Sumbangan
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Fokus Utama Kami */}
      <section className="bg-zinc-50 py-20 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-xs font-bold text-red-600 tracking-widest uppercase mb-3">
              Fokus Utama Kami
            </h2>
            <p className="text-3xl font-extrabold text-zinc-900 tracking-tight">
              Lima Aktiviti Utama Penubuhan
            </p>
            <p className="text-gray-500 text-sm mt-3">
              Tumpuan strategik kami dalam menyantuni kebajikan penerima manfaat melalui perancangan yang tersusun dan berimpak tinggi.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {[
              {
                code: 'PKM',
                label: 'Khidmat Masyarakat',
                desc: 'Santunan asnaf, bantuan kecemasan dan penyaluran keperluan asas.'
              },
              {
                code: 'PPL',
                label: 'Pendidikan & Latihan',
                desc: 'Sokongan pembelajaran, motivasi pelajar dan pemerkasaan kemahiran.'
              },
              {
                code: 'PPP',
                label: 'Peningkatan Pendapatan',
                desc: 'Inisiatif ekonomi mikro dan peluang sara hidup yang mampan.'
              },
              {
                code: 'PPK',
                label: 'Pembangunan Komuniti',
                desc: 'Pengukuhan ukhuwah setempat, prasarana ibadah dan kesejahteraan.'
              },
              {
                code: 'PKAS',
                label: 'Kelestarian Alam Sekitar',
                desc: 'Pemuliharaan ekosistem, kesedaran hijau dan tanggungjawab alam.'
              },
            ].map((act, index) => (
              <div
                key={index}
                className="bg-white border border-gray-100 p-6 rounded-xl shadow-sm text-center hover:shadow-md hover:border-red-200 transition-all group flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 bg-red-50 text-red-600 rounded-xl flex items-center justify-center font-extrabold text-xs mx-auto mb-4 group-hover:bg-red-600 group-hover:text-white transition-all tracking-wider">
                    {act.code}
                  </div>
                  <h3 className="font-bold text-zinc-900 text-sm leading-snug mb-2">
                    {act.label}
                  </h3>
                  <p className="text-xs text-gray-500 leading-relaxed">
                    {act.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Carousel Poster Event Yang Dah Lepas (Tahun 2026) */}
      <section className="bg-white py-20 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-xs font-bold text-red-600 tracking-widest uppercase mb-3">
              Arkib Visual 2026
            </h2>
            <p className="text-3xl font-extrabold text-zinc-900 tracking-tight">
              Poster Sepanjang Tahun 2026
            </p>
            <p className="text-gray-500 text-sm mt-3">
              Sorotan poster program kebajikan dan kemasyarakatan yang telah berlangsung sepanjang tahun 2026. Klik poster untuk paparan penuh.
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            <div className="bg-zinc-50 border border-gray-200 rounded-2xl p-4 sm:p-6 shadow-sm">
              <div className="relative rounded-xl overflow-hidden bg-zinc-900 flex items-center justify-center min-h-[320px] sm:min-h-[420px]">
                <img
                  src={posterLepas2026[posterSlide].src}
                  alt={posterLepas2026[posterSlide].tajuk}
                  onClick={() => setSelectedImage(posterLepas2026[posterSlide].src)}
                  className="max-h-[440px] w-auto object-contain cursor-pointer transition-transform duration-300 hover:scale-[1.02]"
                />

                <button
                  type="button"
                  onClick={prevPoster}
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 hover:bg-red-600 text-white flex items-center justify-center transition-colors focus:outline-none"
                  aria-label="Poster Sebelumnya"
                >
                  &larr;
                </button>

                <button
                  type="button"
                  onClick={nextPoster}
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 hover:bg-red-600 text-white flex items-center justify-center transition-colors focus:outline-none"
                  aria-label="Poster Seterusnya"
                >
                  &rarr;
                </button>
              </div>

              <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-1">
                <div>
                  <h3 className="text-sm font-bold text-zinc-900">
                    {posterLepas2026[posterSlide].tajuk}
                  </h3>
                  <p className="text-xs text-gray-500">
                    {posterLepas2026[posterSlide].catatan} ({posterSlide + 1} / {posterLepas2026.length})
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  {posterLepas2026.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setPosterSlide(idx)}
                      className={`h-2.5 rounded-full transition-all ${
                        idx === posterSlide ? "w-7 bg-red-600" : "w-2.5 bg-gray-300 hover:bg-gray-400"
                      }`}
                      aria-label={`Pilih poster ${idx + 1}`}
                    />
                  ))}
                </div>
              </div>

              {/* Thumbnail Pantas */}
              <div className="mt-4 pt-4 border-t border-gray-200 grid grid-cols-4 gap-2 sm:gap-3">
                {posterLepas2026.map((item, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setPosterSlide(idx)}
                    className={`relative h-16 sm:h-20 rounded-lg overflow-hidden border-2 transition-all ${
                      idx === posterSlide
                        ? "border-red-600 ring-2 ring-red-200"
                        : "border-transparent opacity-75 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={item.src}
                      alt={item.tajuk}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>

              <div className="mt-5 text-center">
                <Link
                  href="/programs"
                  className="inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold rounded-lg text-red-600 bg-red-50 hover:bg-red-100 transition-colors"
                >
                  Lihat Semua Program &amp; Aktiviti &rarr;
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Bottom Call-To-Action (CTA) - PENDAFTARAN SUKARELAWAN */}
      <section className="bg-zinc-950 text-white py-16 relative overflow-hidden border-t border-zinc-800">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(220,38,38,0.1),transparent_50%)]" />
        <div className="max-w-4xl mx-auto text-center px-4 relative z-10 space-y-6">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-red-600/20 text-red-400 border border-red-500/30 uppercase tracking-wider">
            Skuad Sukarelawan IKHTIAR Foundation
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Bersama Menabur Bakti, Menyemai Kasih Sayang
          </h2>
          <p className="text-gray-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Jadikan langkah anda lebih bermakna. Sertai barisan sukarelawan kami untuk turun padang menyantuni golongan asnaf, menghulurkan bantuan, dan membawa senyuman kepada mereka yang memerlukan.
          </p>
          <div className="pt-4">
            <a
              href="https://tinyurl.com/PendaftaranSukarelawanIF"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-8 py-4 text-base font-bold rounded-lg text-white bg-red-600 hover:bg-red-700 active:bg-red-800 transition-all shadow-lg hover:shadow-red-600/30"
            >
              Daftar Sebagai Sukarelawan Sekarang &rarr;
            </a>
          </div>
        </div>
      </section>

      {/* POPUP MODAL LIGHTBOX */}
      {selectedImage && (
        <div 
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 transition-opacity duration-300"
          onClick={() => setSelectedImage(null)}
        >
          <div 
            className="relative max-w-3xl w-full bg-white p-2 rounded-2xl shadow-2xl animate-in fade-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              onClick={() => setSelectedImage(null)}
              className="absolute -top-12 right-0 bg-white/20 text-white hover:bg-white/40 hover:text-white rounded-full px-3 py-1 text-sm font-bold transition-all"
            >
              ✕ Tutup
            </button>
            
            <div className="rounded-xl overflow-hidden bg-gray-100 max-h-[75vh] flex items-center justify-center">
              <img 
                src={selectedImage} 
                alt="Paparan Poster Besar" 
                className="w-full h-auto max-h-[75vh] object-contain mx-auto"
              />
            </div>
          </div>
        </div>
      )}

    </div>
  );
}