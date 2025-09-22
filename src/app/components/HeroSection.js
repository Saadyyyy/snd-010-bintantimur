import Image from "next/image";

export default function HeroSection() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 via-white to-indigo-50 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply opacity-30 animate-pulse blur-2xl"></div>
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-indigo-200 rounded-full mix-blend-multiply opacity-30 animate-pulse delay-1000 blur-2xl"></div>
      
      {/* Oval blur elements */}

      <div className="absolute bottom-32 right-1/3 w-80 h-48 bg-gradient-to-l from-blue-300 to-cyan-300 rounded-full blur-2xl opacity-25 animate-pulse delay-700"></div>
      
      <div className="max-w-7xl mx-auto relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center min-h-[85vh]">
          {/* Teks di Kiri */}
          <div className="order-2 lg:order-1">
            <div className="space-y-10">
              <div className="space-y-6">
                <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-blue-100 to-indigo-100 text-blue-800 rounded-full text-sm font-semibold border border-blue-200">
                  <span className="mr-2">🎓</span>
                  Sekolah Dasar Unggulan
                </div>
                <h1 className="text-6xl md:text-7xl lg:text-8xl font-black text-gray-900 leading-none tracking-tight">
                  SDN 010
                  <span className="block bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent animate-gradient">
                    Bintan Timur
                  </span>
                </h1>
              </div>
              
              <p className="text-2xl md:text-3xl text-gray-600 leading-relaxed font-light max-w-2xl">
                Membangun generasi cerdas dan berkarakter melalui pendidikan berkualitas dengan 
                <span className="text-blue-600 font-medium">pendekatan modern </span>  dan
                <span className="text-indigo-600 font-medium"> inovatif</span>.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-6 pt-6">
                <button className="group bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white px-10 py-5 rounded-2xl font-bold text-lg hover:from-blue-700 hover:via-indigo-700 hover:to-purple-700 transition-all duration-200 shadow-2xl hover:shadow-blue-500/25 transform hover:-translate-y-2 hover:scale-105">
                  <span className="flex items-center justify-center gap-3">
                    Jelajahi Sekolah
                    <svg className="w-6 h-6 group-hover:translate-x-2 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </span>
                </button>
                <button className="border-3 border-gray-300 text-gray-700 px-10 py-5 rounded-2xl font-bold text-lg hover:border-blue-600 hover:text-blue-600 hover:bg-blue-50 transition-all duration-300 hover:shadow-xl transform hover:-translate-y-1">
                  Info Pendaftaran
                </button>
              </div>
              
              <div className="grid grid-cols-3 gap-10 pt-16">
                <div className="text-center group cursor-pointer">
                  <div className="text-4xl md:text-5xl font-black bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent group-hover:scale-125 transition-all duration-200">
                    500+
                  </div>
                  <div className="text-base text-gray-500 font-semibold mt-2 group-hover:text-blue-600 transition-colors duration-300">
                    Siswa Aktif
                  </div>
                </div>
                <div className="text-center group cursor-pointer">
                  <div className="text-4xl md:text-5xl font-black bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent group-hover:scale-125 transition-all duration-200">
                    25+
                  </div>
                  <div className="text-base text-gray-500 font-semibold mt-2 group-hover:text-indigo-600 transition-colors duration-300">
                    Guru Profesional
                  </div>
                </div>
                <div className="text-center group cursor-pointer">
                  <div className="text-4xl md:text-5xl font-black bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent group-hover:scale-125 transition-all duration-200">
                    15+
                  </div>
                  <div className="text-base text-gray-500 font-semibold mt-2 group-hover:text-purple-600 transition-colors duration-300">
                    Tahun Berdiri
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Gambar di Kanan */}
          <div className="order-1 lg:order-2">
            <div className="relative group">
              <div className="absolute -inset-6 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-[3rem] opacity-25 group-hover:opacity-40 transition-all duration-300 animate-pulse"></div>
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/20 to-purple-500/20 rounded-[2.5rem]"></div>
                <Image
                  src="/school.png"
                  alt="SDN 010 Bintan Timur"
                  width={800}
                  height={600}
                  className="rounded-[2.5rem] shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)] w-full h-auto transform group-hover:scale-110 group-hover:rotate-1 transition-all duration-300"
                  priority
                />
                <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-t from-black/20 via-transparent to-white/10"></div>
                
                {/* Floating elements */}
                <div className="absolute -top-4 -right-4 w-20 h-20 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center text-2xl animate-bounce">
                  ⭐
                </div>
                <div className="absolute -bottom-6 -left-6 w-16 h-16 bg-gradient-to-r from-green-400 to-blue-500 rounded-full flex items-center justify-center text-xl animate-pulse">
                  📚
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}