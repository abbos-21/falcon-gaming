import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import ZonesSection from '@/components/ZonesSection';
import HardwareSection from '@/components/HardwareSection';
import BookingSection from '@/components/BookingSection';
import MapSection from '@/components/MapSection';
import GallerySection from '@/components/GallerySection';
import SocialSection from '@/components/SocialSection';
import CTABanner from '@/components/CTABanner';
import FooterSection from '@/components/FooterSection';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <ZonesSection />
      <HardwareSection />
      <BookingSection />
      <MapSection />
      <GallerySection />
      <SocialSection />
      <CTABanner />
      <FooterSection />
    </div>
  );
};

export default Index;
