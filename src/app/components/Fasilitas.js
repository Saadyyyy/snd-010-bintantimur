import React from 'react';

const Fasilitas = () => {
  return (
    <section className="relative py-20 bg-gradient-to-br from-gray-50 to-white overflow-hidden">
      {/* Simple Background Decorative Elements */}
      <div className="absolute top-10 right-10 w-80 h-80 bg-gray-100 rounded-full opacity-10 blur-3xl"></div>
      <div className="absolute bottom-10 left-10 w-64 h-64 bg-blue-50 rounded-full opacity-15 blur-2xl"></div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-gray-800 mb-6">
            Fasilitas <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">Sekolah</span>
          </h2>
          <p className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed font-light">
            Berbagai fasilitas modern yang mendukung proses pembelajaran dan perkembangan siswa di SDN 10 Bintan Timur
          </p>
        </div>

        {/* Facilities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {/* Media Sosial */}
          <div className="group relative h-full w-full">
            <div className="absolute -inset-2 bg-gray-200 rounded-3xl opacity-10 group-hover:opacity-20 transition-all duration-500 blur-lg"></div>
        <div className="relative bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-500 transform group-hover:-translate-y-2 border border-gray-100 min-h-[280px] flex flex-col w-full">
          <div className="flex items-start mb-6">
            <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-500 shadow-md">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 4V2a1 1 0 011-1h8a1 1 0 011 1v2m0 0V1a1 1 0 011 1v8a1 1 0 01-1 1H8a1 1 0 01-1-1V4m0 0H4a1 1 0 00-1 1v16a1 1 0 001 1h16a1 1 0 001-1V5a1 1 0 00-1-1h-3" />
                  </svg>
                </div>
                <h3 className="text-2xl font-black text-gray-800 group-hover:text-blue-600 transition-colors duration-300">Media Sosial</h3>
              </div>
              <p className="text-gray-700 leading-relaxed text-lg group-hover:text-gray-800 transition-colors duration-300">
                Melalui website SDN 10 Bintan Timur, seluruh siswa/i dapat mengakses materi pembelajaran dan dapat mengetahui informasi sekolah
              </p>
            </div>
          </div>

          {/* Free WiFi */}
          <div className="group relative h-full w-full">
            <div className="absolute -inset-2 bg-gray-200 rounded-3xl opacity-10 group-hover:opacity-20 transition-all duration-200 blur-lg"></div>
            <div className="relative bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-200 transform group-hover:-translate-y-2 border border-gray-100 min-h-[280px] flex flex-col w-full">
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-200 shadow-md">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0" />
                  </svg>
                </div>
                <h3 className="text-2xl font-black text-gray-800 group-hover:text-blue-600 transition-colors duration-300">Free WiFi</h3>
              </div>
              <p className="text-gray-700 leading-relaxed text-lg group-hover:text-gray-800 transition-colors duration-300">
                SDN 10 Bintan Timur dilengkapi dengan fasilitas free wifi yang dapat diakses di lingkungan sekolah
              </p>
            </div>
          </div>

          {/* Perpustakaan */}
          <div className="group relative h-full w-full">
            <div className="relative bg-white rounded-3xl p-8 shadow-xl hover:shadow-gray-300 transition-all duration-200 transform group-hover:-translate-y-2 group-hover:scale-102 border border-gray-200 min-h-[280px] flex flex-col w-full">
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-200 shadow-md">

                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
                <h3 className="text-2xl font-black text-blue-600 group-hover:text-blue-600 transition-colors duration-300">Perpustakaan</h3>
              </div>
              <p className="text-gray-700 leading-relaxed text-lg group-hover:text-gray-800 transition-colors duration-300">
                Menyediakan berbagai jenis bahan bacaan dan informasi, seperti buku, majalah, dan media digital, yang dapat digunakan oleh siswa/i untuk belajar
              </p>
            </div>
          </div>

          {/* Forum */}
          <div className="group relative h-full w-full">
            <div className="absolute -inset-2 bg-gray-200 rounded-3xl opacity-10 group-hover:opacity-20 transition-all duration-200 blur-lg"></div>
            <div className="relative bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-200 transform group-hover:-translate-y-2 border border-gray-100 min-h-[280px] flex flex-col w-full">
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-200 shadow-md">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-black text-gray-800 group-hover:text-blue-600 transition-colors duration-300">Forum</h3>
              </div>
              <p className="text-gray-700 leading-relaxed text-lg group-hover:text-gray-800 transition-colors duration-300">
                Masukan kritik dan saran yang membangun untuk kemajuan sekolah
              </p>
            </div>
          </div>

          {/* PPDB */}
          <div className="group relative h-full w-full">
            <div className="absolute -inset-2 bg-gray-200 rounded-3xl opacity-10 group-hover:opacity-20 transition-all duration-200 blur-lg"></div>
            <div className="relative bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-200 transform group-hover:-translate-y-2 border border-gray-100 min-h-[280px] flex flex-col w-full">
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-200 shadow-md">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-black text-gray-800 group-hover:text-blue-600 transition-colors duration-300">PPDB</h3>
              </div>
              <p className="text-gray-700 leading-relaxed text-lg group-hover:text-gray-800 transition-colors duration-300">
                Dukungan penerimaan siswa baru secara online
              </p>
            </div>
          </div>

          {/* Sistem Informasi Sekolah */}
          <div className="group relative h-full w-full">
            <div className="absolute -inset-2 bg-gray-200 rounded-3xl opacity-10 group-hover:opacity-20 transition-all duration-200 blur-lg"></div>
            <div className="relative bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-200 transform group-hover:-translate-y-2 border border-gray-100 min-h-[280px] flex flex-col w-full">
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-200 shadow-md">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-black text-gray-800 group-hover:text-blue-600 transition-colors duration-300">Sistem Informasi</h3>
              </div>
              <p className="text-gray-700 leading-relaxed text-lg group-hover:text-gray-800 transition-colors duration-300">
                Informasi kegiatan pembelajaran, prestasi serta perkembangan siswa/i
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Fasilitas;