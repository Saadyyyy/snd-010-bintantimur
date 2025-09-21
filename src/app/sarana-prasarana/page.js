import Navbar from '../components/Navbar';
import SaranaPrasarana from '../components/SaranaPrasarana';
import Footer from '../components/Footer';

export default function SaranaPrasaranaPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <SaranaPrasarana />
      <Footer />
    </div>
  );
}

export const metadata = {
  title: 'Sarana dan Prasarana - SDN 010 Bintang Timur',
  description: 'Fasilitas lengkap dan modern SDN 010 Bintang Timur yang mendukung proses pembelajaran dan kegiatan siswa.',
};