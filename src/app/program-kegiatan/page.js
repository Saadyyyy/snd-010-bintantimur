import Navbar from '../components/Navbar';
import ProgramKegiatan from '../components/ProgramKegiatan';
import Footer from '../components/Footer';

export const metadata = {
  title: 'Program Kegiatan - SDN 010 Bintan Timur',
  description: 'Program kegiatan semester ganjil tahun pelajaran 2025/2026 SDN 010 Bintan Timur',
};

export default function ProgramKegiatanPage() {
  return (
    <>
      <Navbar />
      <ProgramKegiatan />
      <Footer />
    </>
  );
}