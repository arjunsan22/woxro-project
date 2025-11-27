import HeroSection from '../components/HeroSection';
import CubesSection from '../components/CubesSection';
import EndSection from '../components/EndSection';

export default function Home() {
  return (
    <main className="scroll-container">
      <HeroSection />
      <CubesSection />
      <EndSection />
    </main>
  );
}
