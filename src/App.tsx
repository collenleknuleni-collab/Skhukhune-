import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { RunnerSection } from './components/RunnerSection';
import { GallerySection } from './components/GallerySection';
import { OrderingAndScheduleSection } from './components/OrderingAndScheduleSection';
import { DeliveryAndPoliciesSection } from './components/DeliveryAndPoliciesSection';
import { OrderEnquirySection } from './components/OrderEnquirySection';
import { PortfolioSection, Footer } from './components/PortfolioAndFooter';

export default function App() {
  return (
    <div className="min-h-screen bg-[#F7F4EE] text-[#141413]">
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <RunnerSection />
        <GallerySection />
        <OrderingAndScheduleSection />
        <DeliveryAndPoliciesSection />
        <OrderEnquirySection />
        <PortfolioSection />
      </main>
      <Footer />
    </div>
  );
}
