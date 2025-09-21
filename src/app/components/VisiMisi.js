const VisiMisi = () => {
  const backgroundElements = [
    { size: "w-80 h-80", position: "top-10 right-10", gradient: "from-blue-300 to-indigo-300", blur: "blur-3xl", opacity: "opacity-15", delay: "" }
  ];

  const sections = [
    {
      id: "visi",
      title: "VISI SEKOLAH",
      icon: (
        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
        </svg>
      ),
      gradient: "from-blue-600 to-indigo-600",
      bgGradient: "from-blue-50 via-white to-indigo-100",
      shadowColor: "hover:shadow-blue-500/25",
      blurGradient: "from-blue-600 via-indigo-600 to-purple-600",
      content: [
        "Menjadi sekolah dasar yang membentuk generasi cerdas, berkarakter, dan berwawasan global.",
        "Mewujudkan sekolah dasar unggul dalam prestasi, berbudaya, serta peduli lingkungan dan sosial.",
        "Menjadi sekolah yang menghasilkan siswa berprestasi, berakhlak mulia, dan cinta tanah air.",
        "Menjadi pusat pendidikan dasar yang inovatif dan menyenangkan untuk membentuk siswa yang kreatif dan kritis."
      ]
    },
    {
      id: "misi",
      title: "MISI SEKOLAH",
      icon: (
        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      gradient: "from-green-600 to-emerald-600",
      bgGradient: "from-green-50 via-white to-emerald-100",
      shadowColor: "hover:shadow-green-500/25",
      blurGradient: "from-green-600 via-emerald-600 to-teal-600",
      bulletGradient: "from-green-500 to-emerald-500",
      content: [
        "Mendorong siswa berpikir kritis dan kreatif melalui pembelajaran berbasis proyek dan pemecahan masalah.",
        "Mewujudkan suasana belajar yang menyenangkan dan ramah anak, dengan pendekatan yang sesuai perkembangan usia.",
        "Meningkatkan kompetensi guru dalam merancang pembelajaran yang inovatif, interaktif, dan relevan dengan kebutuhan zaman.",
        "Mengoptimalkan penggunaan teknologi pendidikan untuk menunjang proses belajar mengajar yang efektif.",
        "Mengembangkan potensi siswa secara menyeluruh melalui kegiatan akademik dan non-akademik yang membangun karakter, bakat, dan keterampilan."
      ]
    },
    {
      id: "tujuan",
      title: "TUJUAN SEKOLAH",
      icon: (
        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      gradient: "from-purple-600 to-violet-600",
      bgGradient: "from-purple-50 via-white to-violet-100",
      shadowColor: "hover:shadow-purple-500/25",
      blurGradient: "from-purple-600 via-violet-600 to-fuchsia-600",
      bulletGradient: "from-purple-500 to-violet-500",
      content: [
        "Mengembangkan potensi peserta didik secara menyeluruh agar menjadi pribadi yang bermartabat, menghargai sesama, dan memiliki kepedulian sosial.",
        "Menumbuhkan kemampuan berpikir kritis, logis, dan kreatif dalam menyelesaikan masalah serta mengambil keputusan secara bijaksana.",
        "Membentuk karakter kejujuran dan integritas dalam kehidupan sehari-hari melalui keteladanan dan pembiasaan nilai-nilai kebaikan.",
        "Menanamkan sikap disiplin, tanggung jawab, dan keteraturan dalam belajar maupun berperilaku di lingkungan sekolah dan masyarakat.",
        "Mendorong semangat melayani dengan kasih dan rendah hati, serta menghargai keberagaman dalam kehidupan bermasyarakat."
      ]
    }
  ];

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-white relative overflow-hidden">
      {/* Simple background decorative elements */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-gray-100 rounded-full opacity-10 blur-3xl"></div>
      <div className="absolute bottom-20 right-20 w-80 h-80 bg-blue-50 rounded-full opacity-15 blur-2xl"></div>
      
      <div className="max-w-7xl mx-auto relative">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-100 to-indigo-100 text-blue-800 rounded-full text-sm font-semibold border border-blue-200 mb-6">
            <span className="mr-2">🎯</span>
            Fondasi Pendidikan Berkualitas
          </div>
          <h2 className="text-5xl md:text-6xl font-black text-gray-900 mb-6 leading-tight">
            Visi, Misi &
            <span className="block bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Tujuan
            </span>
          </h2>
          <p className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed font-light">
            Komitmen kami dalam membentuk generasi unggul dan berkarakter melalui 
            <span className="text-blue-600 font-medium">pendidikan holistik</span> dan 
            <span className="text-indigo-600 font-medium">nilai-nilai luhur</span>
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 items-stretch">
          {sections.map((section) => (
            <div key={section.id} className="group relative h-full w-full flex">
              <div className={`absolute -inset-2 bg-gradient-to-r ${section.blurGradient} rounded-3xl opacity-10 group-hover:opacity-15 transition-all duration-700 blur-lg group-hover:blur-xl`} />
              <div className={`relative bg-gradient-to-br ${section.bgGradient} rounded-3xl p-10 shadow-xl ${section.shadowColor} transition-all duration-500 transform group-hover:-translate-y-2 group-hover:scale-102 border border-opacity-50 h-full flex flex-col w-full`}>
                <div className="flex items-center mb-8">
                  <div className={`w-16 h-16 bg-gradient-to-r ${section.gradient} rounded-2xl flex items-center justify-center mr-5 group-hover:scale-110 transition-transform duration-500 shadow-lg`}>
                    {section.icon}
                  </div>
                  <h3 className={`text-2xl md:text-3xl font-black bg-gradient-to-r ${section.gradient} bg-clip-text text-transparent`}>
                    {section.title}
                  </h3>
                </div>
                <div className="space-y-6 text-gray-700">
                  {section.content.map((text, index) => (
                    section.id === 'visi' ? (
                      <p key={index} className="text-lg leading-relaxed group-hover:text-gray-800 transition-colors duration-300">
                        {text}
                      </p>
                    ) : (
                      <div key={index} className="flex items-start group/item">
                        <div className={`w-3 h-3 bg-gradient-to-r ${section.bulletGradient} rounded-full mt-2 mr-4 flex-shrink-0 group-hover/item:scale-125 transition-transform duration-300`} />
                        <p className="text-lg leading-relaxed group-hover:text-gray-800 transition-colors duration-300">
                          {text}
                        </p>
                      </div>
                    )
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default VisiMisi;