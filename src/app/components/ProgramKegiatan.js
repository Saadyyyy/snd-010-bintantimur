'use client';
import { useState } from 'react';

export default function ProgramKegiatan() {
  const [isDownloading, setIsDownloading] = useState(false);

  const programData = {
    title: 'Program Kegiatan SDN 010 Bintan Timur Tahun Pelajaran 2025/2026',
    description: 'Silahkan pilih download dan klik untuk mendownload program kegiatan semester ganjil tahun pelajaran 2025/2026 SDN 010 Bintan Timur.',
    semester: 'Semester Ganjil',
    tahunPelajaran: '2025/2026',
    fileSize: '2.5 MB',
    lastUpdated: '15 Januari 2025',
    downloadUrl: '/files/program-kegiatan-2025-2026.pdf'
  };

  const handleDownload = async (title, url) => {
    setIsDownloading(true);
    try {
      // Simulasi download - dalam implementasi nyata, ini akan mendownload file
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Buat link download
      const link = document.createElement('a');
      link.href = url;
      link.download = `${title.replace(/\s+/g, '-').toLowerCase()}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      alert(`Download ${title} berhasil dimulai!`);
    } catch (error) {
      alert('Terjadi kesalahan saat mendownload file.');
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">
              Program Kegiatan
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Program kegiatan semester ganjil tahun pelajaran 2025/2026
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Program Kegiatan Section */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              PROGRAM KEGIATAN SDN 010 BINTAN TIMUR TAHUN PELAJARAN 2025/2026
            </h2>
            <p className="text-lg text-gray-600 max-w-4xl mx-auto">
              Silahkan pilih download dan klik untuk mendownload program kegiatan semester ganjil
            </p>
          </div>

          {/* Program Card */}
          <div className="max-w-2xl mx-auto">
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-8 border border-blue-200">
              <div className="flex items-start gap-6">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-blue-600 rounded-lg flex items-center justify-center">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                </div>
                
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {programData.title}
                  </h3>
                  <p className="text-gray-600 mb-4">
                    {programData.description}
                  </p>
                  
                  {/* File Info */}
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="text-center p-3 bg-white rounded-lg">
                      <p className="text-sm text-gray-500">Semester</p>
                      <p className="font-semibold text-blue-600">{programData.semester}</p>
                    </div>
                    <div className="text-center p-3 bg-white rounded-lg">
                      <p className="text-sm text-gray-500">Tahun Pelajaran</p>
                      <p className="font-semibold text-blue-600">{programData.tahunPelajaran}</p>
                    </div>
                    <div className="text-center p-3 bg-white rounded-lg">
                      <p className="text-sm text-gray-500">Ukuran File</p>
                      <p className="font-semibold text-blue-600">{programData.fileSize}</p>
                    </div>
                    <div className="text-center p-3 bg-white rounded-lg">
                      <p className="text-sm text-gray-500">Update Terakhir</p>
                      <p className="font-semibold text-blue-600">{programData.lastUpdated}</p>
                    </div>
                  </div>
                  
                  {/* Download Button */}
                  <button
                    onClick={() => handleDownload(programData.title, programData.downloadUrl)}
                    disabled={isDownloading}
                    className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2"
                  >
                    {isDownloading ? (
                      <>
                        <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="m4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Mendownload...
                      </>
                    ) : (
                      <>
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                        Download
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Statistics Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">1</h3>
            <p className="text-gray-600">Total Program</p>
          </div>
          
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">2025/2026</h3>
            <p className="text-gray-600">Tahun Pelajaran</p>
          </div>
          
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">PDF</h3>
            <p className="text-gray-600">Format File</p>
          </div>
        </div>

        {/* Info Section */}
        <div className="bg-blue-50 rounded-lg p-6">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0">
              <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-blue-900 mb-2">Informasi Program Kegiatan</h3>
              <p className="text-blue-800">
                Program kegiatan telah disusun sesuai dengan kalender pendidikan dan mengacu pada kurikulum yang berlaku. 
                Dokumen ini berisi rencana kegiatan pembelajaran dan non-pembelajaran selama semester ganjil tahun pelajaran 2025/2026.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}