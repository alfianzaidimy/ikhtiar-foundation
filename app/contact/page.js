'use client';

export default function ContactPage() {
  const whatsappContacts = [
    {
      name: 'Khadijah',
      displayNumber: '+60 17-525 2911',
      waLink: 'https://wa.me/60175252911',
    },
    {
      name: "'Aizul Kamil",
      displayNumber: '+60 12-632 7678',
      waLink: 'https://wa.me/60126327678',
    },
    {
      name: 'Nadiah Syahirah',
      displayNumber: '+60 10-831 9262',
      waLink: 'https://wa.me/60108319262',
    },
  ];

  return (
    <div className="bg-zinc-50 min-h-screen font-sans">
      
      {/* 1. Header Section */}
      <section className="relative bg-zinc-950 text-white py-20 px-4 text-center overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-zinc-700 via-zinc-900 to-black"></div>
        <div className="max-w-3xl mx-auto relative z-10 space-y-4">
          <span className="text-red-500 font-bold tracking-widest uppercase text-xs px-3 py-1 bg-zinc-900 rounded-full border border-zinc-800">
            Sumbangan & Pertanyaan
          </span>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight">
            Hubungi & Sumbangan
          </h1>
          <p className="text-zinc-400 text-sm md:text-base max-w-xl mx-auto leading-relaxed">
            Salurkan seikhlas hati sumbangan anda demi kelangsungan operasi bantuan asnaf, ataupun kemukakan sebarang pertanyaan am kepada pihak pengurusan kami.
          </p>
        </div>
      </section>

      {/* 2. Main Content Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          {/* Kiri: Info Ur