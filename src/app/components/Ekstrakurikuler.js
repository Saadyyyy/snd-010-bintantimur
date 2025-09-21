'use client';
import { useState } from 'react';

export default function Ekstrakurikuler() {
  const [selectedCategory, setSelectedCategory] = useState('semua');

  const ekstrakurikulerData = [
    {
      id: 1,
      nama: 'Marching Band',
      kategori: 'seni',
      deskripsi: 'Kegiatan musik dan parade yang melatih kekompakan, disiplin, dan kreativitas siswa dalam bermusik',
      jadwal: 'Senin & Kamis 15:00-17:00',
      pembina: 'Pak Ahmad Mustofa',
      prestasi: 'Juara 2 Lomba Marching Band Tingkat Kabupaten 2023',
      foto: '/school.png',
      icon: 'M9 19V6l12-1v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-1'
    },
    {
      id: 2,
      nama: 'Seni Bela Diri',
      kategori: 'olahraga',
      deskripsi: 'Melatih kedisiplinan, kepercayaan diri, dan kemampuan bela diri siswa melalui karate dan pencak silat',
      jadwal: 'Selasa & Jumat 15:30-17:00',
      pembina: 'Bu Sari Dewi',
      prestasi: 'Juara 1 Karate Tingkat Provinsi 2023',
      foto: '/school.png',
      icon: 'M12 2l3.09 6.26L22 9l-5 4.87L18.18 22 12 18.27 5.82 22 7 13.87 2 9l6.91-.74L12 2z'
    },
    {
      id: 3,
      nama: 'Sepak Bola',
      kategori: 'olahraga',
      deskripsi: 'Mengembangkan kemampuan bermain sepak bola, kerjasama tim, dan sportivitas siswa',
      jadwal: 'Rabu & Sabtu 15:00-17:00',
      pembina: 'Pak Budi Santoso',
      prestasi: 'Juara 3 Liga Pelajar Kabupaten 2023',
      foto: '/school.png',
      icon: 'M8 12a4 4 0 118 0 4 4 0 01-8 0zm4-6a6 6 0 100 12 6 6 0 000-12z'
    },
    {
      id: 4,
      nama: 'Renang',
      kategori: 'olahraga',
      deskripsi: 'Melatih teknik renang yang benar dan meningkatkan kebugaran jasmani siswa',
      jadwal: 'Kamis 14:00-16:00',
      pembina: 'Bu Lisa Pratiwi',
      prestasi: 'Juara 2 Renang Gaya Bebas Tingkat Kota 2023',
      foto: '/school.png',
      icon: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z'
    },
    {
      id: 5,
      nama: 'Pramuka',
      kategori: 'karakter',
      deskripsi: 'Membentuk karakter kepemimpinan, kemandirian, dan cinta alam melalui kegiatan kepramukaan',
      jadwal: 'Jumat 14:00-16:00',
      pembina: 'Pak Eko Prasetyo',
      prestasi: 'Juara 1 Lomba Pionering Tingkat Kabupaten 2023',
      foto: '/school.png',
      icon: 'M12 2l2 7h7l-5.5 4 2 7L12 16l-5.5 4 2-7L3 9h7l2-7z'
    },
    {
      id: 6,
      nama: 'Tari Tradisional',
      kategori: 'seni',
      deskripsi: 'Melestarikan budaya daerah melalui pembelajaran tari tradisional Melayu dan Nusantara',
      jadwal: 'Selasa & Kamis 15:00-16:30',
      pembina: 'Bu Ratna Sari',
      prestasi: 'Juara 1 Festival Tari Tradisional Tingkat Provinsi 2023',
      foto: '/school.png',
      icon: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.94-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z'
    },
    {
      id: 7,
      nama: 'Paduan Suara',
      kategori: 'seni',
      deskripsi: 'Mengembangkan bakat bernyanyi dan harmonisasi suara dalam kelompok paduan suara sekolah',
      jadwal: 'Senin & Rabu 15:30-17:00',
      pembina: 'Bu Maya Indira',
      prestasi: 'Juara 2 Lomba Paduan Suara Tingkat Kabupaten 2023',
      foto: '/school.png',
      icon: 'M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z'
    },
    {
      id: 8,
      nama: 'Robotika',
      kategori: 'teknologi',
      deskripsi: 'Mengenalkan teknologi robotika dan programming untuk mengembangkan kemampuan STEM siswa',
      jadwal: 'Sabtu 09:00-11:00',
      pembina: 'Pak Dedi Kurniawan',
      prestasi: 'Juara 3 Kompetisi Robotika Tingkat Nasional 2023',
      foto: '/school.png',
      icon: 'M12 2l3.09 6.26L22 9l-5 4.87L18.18 22 12 18.27 5.82 22 7 13.87 2 9l6.91-.74L12 2z'
    }
  ];

  const categories = [
    { id: 'semua', name: 'Semua Kegiatan', icon: 'M4 6h16M4 12h16M4 18h16' },
    { id: 'seni', name: 'Seni & Budaya', icon: 'M7 4V2a1 1 0 011-1h8a1 1 0 011 1v2h3a1 1 0 011 1v2a1 1 0 01-1 1h-1v10a2 2 0 01-2 2H7a2 2 0 01-2-2V8H4a1 1 0 01-1-1V5a1 1 0 011-1h3z' },
    { id: 'olahraga', name: 'Olahraga', icon: 'M8 12a4 4 0 118 0 4 4 0 01-8 0zm4-6a6 6 0 100 12 6 6 0 000-12z' },
    { id: 'karakter', name: 'Pembentukan Karakter', icon: 'M12 2l2 7h7l-5.5 4 2 7L12 16l-5.5 4 2-7L3 9h7l2-7z' },
    { id: 'teknologi', name: 'Teknologi', icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z' }
  ];

  const filteredEkstrakurikuler = selectedCategory === 'semua' 
    ? ekstrakurikulerData 
    : ekstrakurikulerData.filter(item => item.kategori === selectedCategory);

  const getKondisiColor = (prestasi) => {
    if (prestasi.includes('Juara 1')) return 'text-green-600 bg-green-100';
    if (prestasi.includes('Juara 2')) return 'text-blue-600 bg-blue-100';
    if (prestasi.includes('Juara 3')) return 'text-orange-600 bg-orange-100';
    return 'text-gray-600 bg-gray-100';
  };

  return (
    <section id="ekstrakurikuler" className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply opacity-20 animate-pulse blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-200 rounded-full mix-blend-multiply opacity-20 animate-pulse delay-1000 blur-3xl"></div>
      
      <div className="max-w-7xl mx-auto relative">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-blue-100 to-indigo-100 text-blue-800 rounded-full text-sm font-semibold border border-blue-200 mb-6">
            <span className="mr-2">🏆</span>
            Kegiatan Ekstrakurikuler
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-gray-900 mb-6 leading-tight">
            EKSTRAKURIKULER
          </h2>
          <p className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed font-light">
            Ada banyak kegiatan ekstrakurikuler yang dapat mengembangkan minat siswa beberapa diantaranya yaitu Marching Band, Seni Bela Diri, Sepak Bola, Renang DLL.
          </p>
        </div>

        {/* Filter Categories */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category, index) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`group flex items-center gap-3 px-6 py-3 rounded-2xl font-semibold transition-all duration-300 transform hover:scale-105 ${
                selectedCategory === category.id
                  ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/25'
                  : 'bg-white text-gray-700 hover:bg-blue-50 hover:text-blue-600 shadow-md hover:shadow-lg'
              }`}
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={category.icon} />
              </svg>
              <span>{category.name}</span>
            </button>
          ))}
        </div>

        {/* Ekstrakurikuler Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredEkstrakurikuler.map((item, index) => (
            <div
              key={item.id}
              className="group bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 hover:scale-105 overflow-hidden border border-gray-100"
              style={{ animationDelay: `${index * 75}ms` }}
            >
              {/* Header dengan Gradient */}
              <div className="h-32 bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-600 relative overflow-hidden">
                <div className="absolute inset-0 bg-black/20"></div>
                <div className="absolute top-4 left-4">
                  <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
                    </svg>
                  </div>
                </div>
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-xl font-bold text-white mb-1 group-hover:text-yellow-200 transition-colors duration-300">
                    {item.nama}
                  </h3>
                </div>
                {/* Decorative elements */}
                <div className="absolute -top-4 -right-4 w-24 h-24 bg-white/10 rounded-full"></div>
                <div className="absolute -bottom-2 -left-2 w-16 h-16 bg-white/10 rounded-full"></div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="mb-4">
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${getKondisiColor(item.prestasi)}`}>
                    🏆 {item.prestasi.split(' ').slice(0, 2).join(' ')}
                  </span>
                </div>
                
                <p className="text-gray-600 text-sm leading-relaxed mb-4 group-hover:text-gray-700 transition-colors duration-300">
                  {item.deskripsi}
                </p>
                
                <div className="space-y-3 text-sm">
                  <div className="flex items-center gap-2 text-gray-500">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>{item.jadwal}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-500">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                    <span>{item.pembina}</span>
                  </div>
                </div>
                
                <button className="w-full mt-6 bg-gradient-to-r from-blue-500 to-indigo-500 text-white py-3 rounded-xl font-semibold hover:from-blue-600 hover:to-indigo-600 transition-all duration-300 transform hover:scale-105 shadow-md hover:shadow-lg">
                  Lihat Detail
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Statistics Section */}
        <div className="mt-20 bg-white rounded-3xl shadow-xl p-8 md:p-12">
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Statistik Ekstrakurikuler</h3>
            <p className="text-gray-600 text-lg">Data pencapaian dan partisipasi siswa dalam kegiatan ekstrakurikuler</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center group cursor-pointer">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors duration-300">250+</div>
              <div className="text-gray-600 font-medium">Siswa Aktif</div>
            </div>
            
            <div className="text-center group cursor-pointer">
              <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                </svg>
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2 group-hover:text-green-600 transition-colors duration-300">15+</div>
              <div className="text-gray-600 font-medium">Prestasi Diraih</div>
            </div>
            
            <div className="text-center group cursor-pointer">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2 group-hover:text-purple-600 transition-colors duration-300">8</div>
              <div className="text-gray-600 font-medium">Jenis Kegiatan</div>
            </div>
            
            <div className="text-center group cursor-pointer">
              <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2 group-hover:text-orange-600 transition-colors duration-300">100%</div>
              <div className="text-gray-600 font-medium">Partisipasi Aktif</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}