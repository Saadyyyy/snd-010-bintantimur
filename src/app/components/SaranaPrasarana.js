'use client';
import { useState } from 'react';

export default function SaranaPrasarana() {
  const [activeCategory, setActiveCategory] = useState('semua');

  const fasilitasData = [
    {
      id: 1,
      nama: 'Ruang Kelas',
      kategori: 'akademik',
      deskripsi: 'Ruang kelas yang nyaman dan dilengkapi dengan fasilitas pembelajaran modern',
      jumlah: '12 Ruang',
      kondisi: 'Baik',
      foto: '/school.png',
      icon: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4'
    },
    {
      id: 2,
      nama: 'Perpustakaan',
      kategori: 'akademik',
      deskripsi: 'Perpustakaan dengan koleksi buku yang lengkap dan ruang baca yang nyaman',
      jumlah: '1 Ruang',
      kondisi: 'Sangat Baik',
      foto: '/school.png',
      icon: 'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253'
    },
    {
      id: 3,
      nama: 'Laboratorium Komputer',
      kategori: 'teknologi',
      deskripsi: 'Lab komputer dengan perangkat terbaru untuk pembelajaran teknologi informasi',
      jumlah: '1 Ruang',
      kondisi: 'Baik',
      foto: '/school.png',
      icon: 'M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z'
    },
    {
      id: 4,
      nama: 'Lapangan Olahraga',
      kategori: 'olahraga',
      deskripsi: 'Lapangan serbaguna untuk berbagai aktivitas olahraga dan kegiatan sekolah',
      jumlah: '1 Lapangan',
      kondisi: 'Baik',
      foto: '/school.png',
      icon: 'M13 10V3L4 14h7v7l9-11h-7z'
    },
    {
      id: 5,
      nama: 'Ruang UKS',
      kategori: 'kesehatan',
      deskripsi: 'Unit Kesehatan Sekolah dengan fasilitas P3K dan perawatan kesehatan siswa',
      jumlah: '1 Ruang',
      kondisi: 'Sangat Baik',
      foto: '/school.png',
      icon: 'M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z'
    },
    {
      id: 6,
      nama: 'Kantin Sekolah',
      kategori: 'penunjang',
      deskripsi: 'Kantin sehat dengan menu bergizi untuk siswa dan guru',
      jumlah: '1 Ruang',
      kondisi: 'Baik',
      foto: '/school.png',
      icon: 'M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17M17 13v4a2 2 0 01-2 2H9a2 2 0 01-2-2v-4m8 0V9a2 2 0 00-2-2H9a2 2 0 00-2 2v4.01'
    },
    {
      id: 7,
      nama: 'Mushola',
      kategori: 'ibadah',
      deskripsi: 'Tempat ibadah yang nyaman untuk kegiatan keagamaan siswa dan guru',
      jumlah: '1 Ruang',
      kondisi: 'Sangat Baik',
      foto: '/school.png',
      icon: 'M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0'
    },
    {
      id: 8,
      nama: 'Toilet',
      kategori: 'penunjang',
      deskripsi: 'Fasilitas sanitasi yang bersih dan terawat untuk siswa dan guru',
      jumlah: '6 Unit',
      kondisi: 'Baik',
      foto: '/school.png',
      icon: 'M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z'
    }
  ];

  const categories = [
    { id: 'semua', nama: 'Semua Fasilitas', icon: 'M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z' },
    { id: 'akademik', nama: 'Akademik', icon: 'M12 14l9-5-9-5-9 5 9 5z M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z' },
    { id: 'teknologi', nama: 'Teknologi', icon: 'M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z' },
    { id: 'olahraga', nama: 'Olahraga', icon: 'M13 10V3L4 14h7v7l9-11h-7z' },
    { id: 'penunjang', nama: 'Penunjang', icon: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4' }
  ];

  const filteredFasilitas = activeCategory === 'semua' 
    ? fasilitasData 
    : fasilitasData.filter(item => item.kategori === activeCategory);

  const getKondisiColor = (kondisi) => {
    switch (kondisi) {
      case 'Sangat Baik': return 'text-green-600 bg-green-100';
      case 'Baik': return 'text-blue-600 bg-blue-100';
      case 'Cukup': return 'text-yellow-600 bg-yellow-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <section id="sarana-prasarana" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header Section */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-full mb-6">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Sarana & <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Prasarana</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Fasilitas lengkap dan modern untuk mendukung proses pembelajaran yang optimal dan pengembangan potensi siswa
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`flex items-center gap-2 px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                activeCategory === category.id
                  ? 'bg-blue-600 text-white shadow-lg transform scale-105'
                  : 'bg-white text-gray-600 hover:text-blue-600 hover:bg-blue-50 shadow-md hover:shadow-lg'
              }`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={category.icon} />
              </svg>
              {category.nama}
            </button>
          ))}
        </div>

        {/* Facilities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredFasilitas.map((fasilitas, index) => (
            <div
              key={fasilitas.id}
              className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group transform hover:-translate-y-2"
              style={{
                animationDelay: `${index * 50}ms`
              }}
            >
              {/* Card Header */}
              <div className="relative bg-gradient-to-r from-blue-600 to-purple-600 p-6 text-white">
                <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full -translate-y-12 translate-x-12"></div>
                <div className="relative z-10">
                  <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mb-4 mx-auto">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={fasilitas.icon} />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-center mb-2">{fasilitas.nama}</h3>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6">
                <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                  {fasilitas.deskripsi}
                </p>
                
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-500">Jumlah:</span>
                    <span className="text-sm font-semibold text-gray-800">{fasilitas.jumlah}</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-500">Kondisi:</span>
                    <span className={`text-xs font-semibold px-3 py-1 rounded-full ${getKondisiColor(fasilitas.kondisi)}`}>
                      {fasilitas.kondisi}
                    </span>
                  </div>
                </div>

                {/* Action Button */}
                <div className="mt-6 pt-4 border-t border-gray-100">
                  <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-2 px-4 rounded-lg font-medium hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105">
                    Lihat Detail
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Statistics Section */}
        <div className="mt-20 bg-white rounded-2xl shadow-lg p-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <div className="text-3xl font-bold text-gray-800 mb-2">12</div>
              <div className="text-gray-600 font-medium">Ruang Kelas</div>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="text-3xl font-bold text-gray-800 mb-2">95%</div>
              <div className="text-gray-600 font-medium">Kondisi Baik</div>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <div className="text-3xl font-bold text-gray-800 mb-2">8</div>
              <div className="text-gray-600 font-medium">Jenis Fasilitas</div>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="text-3xl font-bold text-gray-800 mb-2">24/7</div>
              <div className="text-gray-600 font-medium">Akses Tersedia</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}