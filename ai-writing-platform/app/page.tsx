import Navbar from '@/components/layout/Navbar';
import HomeContent from '@/components/home/HomeContent';

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <HomeContent />
      </main>
    </>
  );
}
