import Navbar from '../components/Navbar';
import JadwalPembelajaran from '../components/JadwalPembelajaran';
import Footer from '../components/Footer';

export const metadata = {
  title: 'Jadwal Pembelajaran - SDN 010 BINTAN TIMUR',
  description: 'Jadwal pembelajaran dan evaluasi semester ganjil tahun pelajaran 2025/2026 SDN 010 BINTAN TIMUR',
  keywords: 'jadwal pembelajaran, jadwal evaluasi, SDN 010 BINTAN TIMUR, semester ganjil, tahun pelajaran 2025/2026',
};

export default function JadwalPembelajaranPage() {
  return (
    <>
      <Navbar />
      <JadwalPembelajaran />
      <Footer />
    </>
  );
}