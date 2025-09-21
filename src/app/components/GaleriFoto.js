'use client';
import { useState, useEffect } from 'react';

export default function GaleriFoto() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('semua');
  const [photos, setPhotos] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Fetch categories from API
  const fetchCategories = async () => {
    try {
      const response = await fetch('/api/category-galery');
      const data = await response.json();
      
      if (data.success) {
        // Add "Semua Foto" option at the beginning
        const allCategories = [
          { id: 'semua', category: 'Semua Foto' },
          ...data.data
        ];
        setCategories(allCategories);
      } else {
        setError('Gagal memuat kategori');
      }
    } catch (error) {
      console.error('Error fetching categories:', error);
      setError('Terjadi kesalahan saat memuat kategori');
    }
  };

  // Fetch photos from API
  const fetchPhotos = async () => {
    try {
      setLoading(true);
      const categoryParam = selectedCategory === 'semua' ? '' : `?category_id=${selectedCategory}`;
      const response = await fetch(`/api/galeri${categoryParam}`);
      const data = await response.json();
      
      if (data.success) {
        setPhotos(data.data);
      } else {
        setError('Gagal memuat foto galeri');
      }
    } catch (error) {
      console.error('Error fetching photos:', error);
      setError('Terjadi kesalahan saat memuat foto');
    } finally {
      setLoading(false);
    }
  };

  // Load data on component mount
  useEffect(() => {
    fetchCategories();
  }, []);

  // Load photos when category changes
  useEffect(() => {
    fetchPhotos();
  }, [selectedCategory]);

  const openModal = (photo) => {
    setSelectedImage(photo);
  };

  const closeModal = () => {
    setSelectedImage(null);
  };

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-500 text-xl mb-4">⚠️ {error}</div>
          <button 
            onClick={() => {
              setError('');
              fetchCategories();
              fetchPhotos();
            }}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Coba Lagi
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">
              Galeri Foto
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Dokumentasi kegiatan dan prestasi SDN 010 Bintan Timur
            </p>
          </div>
        </div>
      </div>

      {/* Filter Categories */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-200 ${
                selectedCategory === category.id
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-blue-50 hover:text-blue-600 shadow-md'
              }`}
            >
              {category.category}
            </button>
          ))}
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            <span className="ml-3 text-gray-600">Memuat foto...</span>
          </div>
        )}

        {/* Photo Grid */}
        {!loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {photos.length > 0 ? (
              photos.map((photo) => (
                <div
                  key={photo.id}
                  className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 cursor-pointer"
                  onClick={() => openModal(photo)}
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={photo.image || '/school.png'}
                      alt={photo.title}
                      className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                      onError={(e) => {
                        e.target.src = '/school.png';
                      }}
                    />
                    <div className="absolute top-2 right-2">
                      <span className="bg-blue-600 text-white px-2 py-1 rounded-full text-xs font-medium">
                        {photo.category_name || 'Umum'}
                      </span>
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="text-lg font-semibold text-gray-800 mb-2 line-clamp-2">
                      {photo.title}
                    </h3>
                    <p className="text-sm text-gray-600 line-clamp-2">
                      {photo.description || 'Dokumentasi kegiatan sekolah'}
                    </p>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-full text-center py-12">
                <div className="text-gray-500 text-lg mb-4">
                  📷 Belum ada foto untuk kategori ini
                </div>
                <p className="text-gray-400">
                  Foto akan ditampilkan setelah admin mengunggahnya
                </p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Modal */}
      {selectedImage && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-4xl max-h-full overflow-auto">
            <div className="relative">
              <button
                onClick={closeModal}
                className="absolute top-4 right-4 z-10 bg-white bg-opacity-80 hover:bg-opacity-100 rounded-full p-2 transition-all duration-200"
              >
                <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              
              <img
                src={selectedImage.image || '/school.png'}
                alt={selectedImage.title}
                className="w-full max-h-96 object-contain"
                onError={(e) => {
                  e.target.src = '/school.png';
                }}
              />
              
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                    {selectedImage.category_name || 'Umum'}
                  </span>
                </div>
                <h2 className="text-2xl font-bold text-gray-800 mb-3">
                  {selectedImage.title}
                </h2>
                <p className="text-gray-600 leading-relaxed">
                  {selectedImage.description || 'Dokumentasi kegiatan sekolah SDN 010 Bintan Timur'}
                </p>
                <div className="mt-4 text-sm text-gray-500">
                  Dipublikasikan: {new Date(selectedImage.created_at).toLocaleDateString('id-ID', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}