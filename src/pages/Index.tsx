import Header from '@/components/Header';
import HeroSlider from '@/components/HeroSlider';
import CategorySection from '@/components/CategorySection';
import BestSellers from '@/components/BestSellers';
import WhyChooseUs from '@/components/WhyChooseUs';
import FestiveSection from '@/components/FestiveSection';
import Testimonials from '@/components/Testimonials';
import Footer from '@/components/Footer';
import MobileNav from '@/components/MobileNav';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSlider />
        <CategorySection />
        <BestSellers />
        <FestiveSection />
        <WhyChooseUs />
        <Testimonials />
      </main>
      <Footer />
      <MobileNav />
      {/* Add padding at bottom for mobile nav */}
      <div className="h-16 lg:hidden" />
    </div>
  );
};

export default Index;
