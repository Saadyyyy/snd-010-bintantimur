import Navbar from '../components/Navbar';
import GuruKaryawan from '../components/GuruKaryawan';
import Footer from '../components/Footer';

export default function GuruKaryawanPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <GuruKaryawan />
      <Footer />
    </div>
  );
}

export const metadata = {
  title: 'Guru dan Tata Usaha - SDN 010 Bintang Timur',
  description: 'Profil lengkap guru dan Tata Usaha SDN 010 Bintang Timur yang berpengalaman dan berdedikasi dalam memberikan pendidikan terbaik.',
};