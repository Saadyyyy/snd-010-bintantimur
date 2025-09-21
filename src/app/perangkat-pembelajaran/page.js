import Navbar from '../components/Navbar';
import PerangkatPembelajaran from '../components/PerangkatPembelajaran';
import Footer from '../components/Footer';

export const metadata = {
  title: 'Perangkat Pembelajaran - SDN 010 BINTAN TIMUR',
  description: 'RPP satu lembar dan perangkat pembelajaran SDN 010 BINTAN TIMUR sesuai Kurikulum Merdeka. Download RPP Bahasa Indonesia, Matematika, IPA, dan Pendidikan Agama.',
  keywords: 'RPP, perangkat pembelajaran, kurikulum merdeka, SDN 010 BINTAN TIMUR, rencana pelaksanaan pembelajaran',
};

export default function PerangkatPembelajaranPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">
        <PerangkatPembelajaran />
      </main>
      <Footer />
    </div>
  );
}