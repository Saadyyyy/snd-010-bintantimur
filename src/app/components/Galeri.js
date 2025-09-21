'use client';
import { useState } from 'react';
import Image from 'next/image';

export default function Galeri() {
  const [activeTab, setActiveTab] = useState('foto');
  const [selectedImage, setSelectedImage] = useState(null);

  // Data foto kegiatan
  const fotoKegiatan = [
    {
      id: 1,
      title: 'Upacara Bendera Senin',
      description: 'Kegiatan rutin upacara bendera setiap hari Senin',
      image: '/school.png',
      category: 'Upacara'
    },
    {
      id: 2,
      title: 'Kegiatan Belajar Mengajar',
      description: 'Suasana pembelajaran di kelas',
      image: '/school.png',
      category: 'Pembelajaran'
    },
    {
      id: 3,
      title: 'Olahraga Pagi',
      description: 'Kegiatan olahraga rutin siswa',
      image: '/school.png',
      category: 'Olahraga'
    },
    {
      id: 4,
      title: 'Lomba 17 Agustus',
      description: 'Perayaan kemerdekaan Indonesia',
      image: '/school.png',
      category: 'Lomba'
    },
    {
      id: 5,
      title: 'Kegiatan Ekstrakurikuler',
      description: 'Berbagai kegiatan ekstrakurikuler siswa',
      image: '/school.png',
      category: 'Ekstrakurikuler'
    },
    {
      id: 6,
      title: 'Kunjungan Perpustakaan',
      description: 'Siswa membaca di perpustakaan sekolah',
      image: '/school.png',
      category: 'Pembelajaran'
    }
  ];

  // Data video pembelajaran
  const videoPembelajaran = [
    {
      id: 1,
      title: 'Pembelajaran Matematika Kelas 1',
      description: 'Video pembelajaran matematika dasar untuk kelas 1',
      thumbnail: '/school.png',
      duration: '15:30',
      subject: 'Matematika'
    },
    {
      id: 2,
      title: 'Bahasa Indonesia - Membaca Nyaring',
      description: 'Teknik membaca nyaring yang baik dan benar',
      thumbnail: '/school.png',
      duration: '12:45',
      subject: 'Bahasa Indonesia'
    },
    {
      id: 3,
      title: 'IPA - Mengenal Tumbuhan',
      description: 'Pengenalan berbagai jenis tumbuhan di sekitar kita',
      thumbnail: '/school.png',
      duration: '18:20',
      subject: 'IPA'
    },
    {
      id: 4,
      title: 'Pendidikan Karakter',
      description: 'Pembentukan karakter positif pada anak',
      thumbnail: '/school.png',
      duration: '20:15',
      subject: 'Karakter'
    }
  ];

  const categories = ['Semua', 'Upacara', 'Pembelajaran', 'Olahraga', 'Lomba', 'Ekstrakurikuler'];
  const [selectedCategory, setSelectedCategory] = useState('Semua');

  const filteredFoto = selectedCategory === 'Semua' 
    ? fotoKegiatan 
    : fotoKegiatan.filter(foto => foto.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Galeri SDN 010 Bintan Timur
          </h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Dokumentasi kegiatan dan pembelajaran di sekolah kami
          </p>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-center mb-8">
          <div className="bg-white rounded-lg shadow-lg p-2 flex space-x-2">
            <button
              onClick={() => setActiveTab('foto')}
              className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
                activeTab === 'foto'
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'
              }`}
            >
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                Foto Kegiatan
              </div>
            </button>
            <button
              onClick={() => setActiveTab('video')}
              className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
                activeTab === 'video'
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'
              }`}
            >
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                Video Pembelajaran
              </div>
            </button>
          </div>
        </div>

        {/* Foto Kegiatan Section */}
        {activeTab === 'foto' && (
          <div>
            {/* Category Filter */}
            <div className="flex flex-wrap justify-center gap-2 mb-8">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                    selectedCategory === category
                      ? 'bg-blue-600 text-white shadow-md'
                      : 'bg-white text-gray-600 hover:bg-blue-50 hover:text-blue-600 shadow-sm'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Photo Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredFoto.map((foto) => (
                <div
                  key={foto.id}
                  className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer"
                  onClick={() => setSelectedImage(foto)}
                >
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={foto.image}
                      alt={foto.title}
                      fill
                      className="object-cover transition-transform duration-300 hover:scale-110"
                    />
                    <div className="absolute top-4 right-4">
                      <span className="bg-blue-600 text-white px-2 py-1 rounded-full text-xs font-medium">
                        {foto.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">
                      {foto.title}
                    </h3>
                    <p className="text-gray-600 text-sm">
                      {foto.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Video Pembelajaran Section */}
        {activeTab === 'video' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
            {videoPembelajaran.map((video) => (
              <div
                key={video.id}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="relative h-48 overflow-hidden group cursor-pointer">
                  <Image
                    src={video.thumbnail}
                    alt={video.title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="bg-white bg-opacity-20 rounded-full p-4">
                      <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                  </div>
                  <div className="absolute bottom-4 right-4">
                    <span className="bg-black bg-opacity-70 text-white px-2 py-1 rounded text-xs font-medium">
                      {video.duration}
                    </span>
                  </div>
                  <div className="absolute top-4 left-4">
                    <span className="bg-blue-600 text-white px-2 py-1 rounded-full text-xs font-medium">
                      {video.subject}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">
                    {video.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4">
                    {video.description}
                  </p>
                  <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors duration-300 flex items-center justify-center gap-2">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                    Tonton Video
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Image Modal */}
      {selectedImage && (
        <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-4xl max-h-[90vh] overflow-hidden">
            <div className="relative">
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 bg-white bg-opacity-20 hover:bg-opacity-30 text-white rounded-full p-2 transition-all duration-300 z-10"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              <div className="relative h-96">
                <Image
                  src={selectedImage.image}
                  alt={selectedImage.title}
                  fill
                  className="object-cover"
                />
              </div>
            </div>
            <div className="p-6">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                {selectedImage.title}
              </h3>
              <p className="text-gray-600">
                {selectedImage.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}