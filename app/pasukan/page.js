export const metadata = {
  title: 'Barisan Kepimpinan | Ikhtiar Foundation',
  description: 'Kenali barisan pengurusan dan jawatankuasa tertinggi yang memacu misi kemanusiaan Ikhtiar Foundation Malaysia.',
};

// Data rasmi dipecahkan mengikut kategori berasingan
const teamCategories = [
  {
    categoryTitle: 'Pengurusan Tertinggi & Pengerusi',
    members: [
      {
        id: 1,
        name: "Dato' Seri Dr. Ahmad Jailani Bin Muhamed Yunus",
        role: 'Pengasas / Pengerusi',
        image: '/team/DS_Ahmad_Jailani.png',
      },
      {
        id: 2,
        name: 'Khairul Azar Bin Omar',
        role: 'Pengasas / Timbalan Pengerusi',
        image: '/edit.png',
      },
    ],
  },
  {
    categoryTitle: 'Ahli Lembaga Pemegang Amanah',
    members: [
      {
        id: 3,
        name: 'Datuk Abdul Halim Bin Hamzah',
        role: 'Ahli Lembaga Pemegang Amanah',
        image: '/edit.png',
      },
      {
        id: 4,
        name: "Dato' Shamshuzaman Bin Sulaiman",
        role: 'Ahli Lembaga Pemegang Amanah',
        image: '/edit.png',
      },
      {
        id: 5,
        name: "Dato' Jabar Azman Bin Jaafar",
        role: 'Ahli Lembaga Pemegang Amanah',
        image: '/edit.png',
      },
      {
        id: 6,
        name: 'Wan Khairul Anuar Bin Wan Mohd Zain',
        role: 'Ahli Lembaga Pemegang Amanah',
        image: '/edit.png',
      },
      {
        id: 7,
        name: 'Ahmad Abdul Hadi Bin Hamzah',
        role: 'Ahli Lembaga Pemegang Amanah',
        image: '/edit.png',
      },
      {
        id: 8,
        name: 'Syed Amiruddeen Bin Mohd Shaid',
        role: 'Ahli Lembaga Pemegang Amanah',
        image: '/edit.png',
      },
      {
        id: 9,
        name: 'YM Raja Noor Afiz Bin Raja Noor Afandi',
        role: 'Ahli Lembaga Pemegang Amanah',
        image: '/edit.png',
      },
    ],
  },
  {
    categoryTitle: 'Barisan Sekretariat & Pentadbiran',
    members: [
      {
        id: 10,
        name: 'Khadijah Binti Ishak',
        role: 'Setiausaha Kehormat',
        image: '/team/Khadija.jpg',
      },
      {
        id: 11,
        name: 'Nik Norbaizura Binti Nik Wil',
        role: 'Penolong Setiausaha Kehormat',
        image: '/team/Nik.jpg',
      },
      {
        id: 12,
        name: "'Aizul Kamil Bin Ibrahim",
        role: 'Bendahari Kehormat',
        image: '/team/Aizul.jpg',
      },
      {
        id: 13,
        name: 'Nilenurnilam Binti Ahmad',
        role: 'Penolong Bendahari Kehormat',
        image: '/team/NILENURNILAM.png',
      },
      {
        id: 14,
        name: 'Nurul Ain Binti Abd Rahman',
        role: 'Setiausaha Eksekutif',
        image: '/edit.png',
      },
      {
        id: 15,
        name: 'Nur Ilyani Syuhada Binti Nasri',
        role: 'Setiausaha Eksekutif II',
        image: '/edit.png',
      },
      {
        id: 16,
        name: 'Osmainiza Binti Osman',
        role: 'Penolong Setiausaha Eksekutif (Pengurusan Rekod Program dan Keahlian)',
        image: '/team/OSMAINIZA.png',
      },
    ],
  },
  {
    categoryTitle: 'Barisan Pengurusan & Operasi',
    members: [
      {
        id: 17,
        name: 'Aziz Bin Daud',
        role: 'Pengurus Pendanaan',
        image: '/edit.png',
      },
      {
        id: 18,
        name: 'Stanley Low',
        role: 'Pengurus Projek Khas ESG',
        image: '/edit.png',
      },
      {
        id: 19,
        name: 'Syed Muhammad Afiff Bin Sayed Zakaria',
        role: 'Pengurus Komunikasi Korporat',
        image: '/edit.png',
      },
      {
        id: 20,
        name: 'Abdul Razak Ismail',
        role: 'Pengurus Pelaburan',
        image: '/edit.png',
      },
      {
        id: 21,
        name: 'Azam Bin Azmi',
        role: 'Pengurus Hartanah dan Aset',
        image: '/edit.png',
      },
      {
        id: 22,
        name: 'Alfian Zaidi Bin Mohamad Yusof',
        role: 'Pengurus Digital IKHTIAR Foundation',
        image: '/team/edy.png',
      },
      {
        id: 23,
        name: 'Nadiah Syahirah Binti Ahmad Jailani',
        role: 'Pengurus Pejabat Operasi IKHTIAR Foundation',
        image: '/edit.png',
      },
    ],
  },
];

export default function PasukanPage() {
  return (
    <div className="bg-zinc-50 min-h-screen font-sans">
      
      {/* 1. Header Section */}
      <section className="relative bg-zinc-950 text-white py-20 px-4 text-center overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-zinc-700 via-zinc-900 to-black"></div>
        <div className="max-w-3xl mx-auto relative z-10 space-y-4">
          <span className="text-red-500 font-bold tracking-widest uppercase text-xs px-3 py-1 bg-zinc-900 rounded-full border border-zinc-800">
            Our Team
          </span>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight">
            Barisan Pengurusan <span className="text-red-600 block sm:inline">Yayasan</span>
          </h1>
          <p className="text-zinc-400 text-sm md:text-base max-w-xl mx-auto leading-relaxed">
            Sinergi kepimpinan yang komited dalam menguruskan amanah sumbangan demi membela kebajikan asnaf.
          </p>
        </div>
      </section>

      {/* 2. Team Categories & Grid Layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-20">
        {teamCategories.map((group, index) => (
          <div key={index} className="space-y-6">
            
            {/* Tajuk Kategori */}
            <div className="bg-zinc-900 text-white px-6 py-4 rounded-xl shadow-md border-l-8 border-red-600">
              <h2 className="text-lg md:text-xl font-black tracking-wide uppercase">
                {group.categoryTitle}
              </h2>
            </div>

            {/* Grid Kotak Ahli Mengikut Kategori */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 justify-center">
              {group.members.map((member) => (
                <div 
                  key={member.id} 
                  className="group relative bg-gradient-to-b from-red-950 to-zinc-950 rounded-2xl overflow-hidden shadow-md border border-zinc-800/50 aspect-[3/4] flex flex-col justify-end transition-transform duration-300 hover:scale-[1.02] hover:shadow-xl"
                >
                  {/* Logo Khat Rasmi Transparan di Penjuru Atas Kanan */}
                  <div className="absolute top-3 right-3 z-25 select-none opacity-90 transition-opacity duration-300 group-hover:opacity-100 drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]">
                    <svg viewBox="0 0 400 500" className="w-8 h-10">
                      {/* Batang Utama & Lengkungan Bentuk Khat Merah */}
                      <path d="M120,60 L120,380 C120,395 135,410 150,410 L150,60 Z" fill="#dc2626" />
                      <path d="M175,60 L175,380 C175,395 190,410 205,410 L205,60 Z" fill="#dc2626" />
                      <path d="M75,130 L105,130 L105,300 L90,315 L75,300 Z" fill="#dc2626" />
                      <path d="M225,180 L255,180 L255,360 L240,375 L225,360 Z" fill="#dc2626" />
                      <path d="M255,360 L285,360 L285,390 L225,390 Z" fill="#dc2626" />
                      <path d="M95,60 L125,60 L125,90 L95,90 Z" fill="#dc2626" />

                      {/* Titik-titik Hitam di Atas dan Bawah */}
                      <polygon points="120,25 135,40 120,55 105,40" fill="#000000" />
                      <polygon points="150,25 165,40 150,55 135,40" fill="#000000" />
                      <polygon points="195,55 210,70 195,85 180,70" fill="#000000" />
                      <polygon points="115,430 130,445 115,460 100,445" fill="#000000" />
                      <polygon points="145,430 160,445 145,460 130,445" fill="#000000" />
                    </svg>
                  </div>

                  {/* Gambar Ahli dengan Kesan Hitam Putih (Grayscale) ke Berwarna (Color) Bila Hover */}
                  <div className="absolute inset-0 w-full h-full">
                    <img 
                      src={member.image} 
                      alt={member.name}
                      className="w-full h-full object-cover object-center grayscale contrast-125 group-hover:grayscale-0 group-hover:contrast-100 transition-all duration-500 group-hover:scale-105"
                    />
                    {/* Gradient shading bawah kad untuk teks */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
                  </div>

                  {/* Informasi Nama & Jawatan di Bawah */}
                  <div className="relative z-10 p-5 space-y-1 text-white bg-gradient-to-t from-black/95 via-black/70 to-transparent pt-8">
                    <h3 className="font-bold text-sm md:text-base tracking-wide text-zinc-100 line-clamp-2">
                      {member.name}
                    </h3>
                    <p className="text-[11px] font-semibold text-red-400 tracking-wider">
                      {member.role}
                    </p>
                  </div>
                </div>
              ))}
            </div>

          </div>
        ))}
      </div>

    </div>
  );
}