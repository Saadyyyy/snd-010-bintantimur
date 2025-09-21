import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import VisiMisi from "./components/VisiMisi";
import Fasilitas from "./components/Fasilitas";
import Blog from "./components/Blog";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <HeroSection />
      <VisiMisi />
      <Fasilitas />
      <Blog />
      <Footer />
    </div>
  );
}