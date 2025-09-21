import Navbar from '../components/Navbar';
import GaleriFoto from '../components/GaleriFoto';
import Footer from '../components/Footer';

export const metadata = {
  title: 'Galeri Foto - SDN 010 Bintan Timur',
  description: 'Galeri foto kegiatan dan prestasi SDN 010 Bintan Timur. Dokumentasi berbagai aktivitas sekolah.',
  keywords: 'galeri, foto kegiatan, SDN 010 Bintan Timur, dokumentasi sekolah',
};

export default function GaleriPage() {
  return (
    <>
      <Navbar />
      <GaleriFoto />
      <Footer />
    </>
  );
}