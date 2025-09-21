import Navbar from '../components/Navbar';
import Ekstrakurikuler from '../components/Ekstrakurikuler';
import Footer from '../components/Footer';

export default function EkstrakurikulerPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <Ekstrakurikuler />
      <Footer />
    </div>
  );
}

export const metadata = {
  title: 'Ekstrakurikuler - SDN 010 Bintang Timur',
  description: 'Berbagai kegiatan ekstrakurikuler SDN 010 Bintang Timur yang mengembangkan minat, bakat, dan karakter siswa melalui kegiatan seni, olahraga, dan teknologi.',
};