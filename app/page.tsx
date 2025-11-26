import Loader from '@/components/Loader';
import Navbar from '@/components/Navbar';
import Hero from '@/components/home/Hero';
import About from '@/components/home/About';
import Services from '@/components/home/Services';
import Features from '@/components/home/Features';
import Stats from '@/components/home/Stats';
import Team from '@/components/home/Team';
import Testimonials from '@/components/home/Testimonials';
import Blog from '@/components/home/Blog';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Loader />
      <Navbar />
      
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <main className="o-hidden">
            <Hero />
            <About />
            <Services />
            <Features />
            <Stats />
            <Team />
            <Testimonials />
            <Blog />
            <Footer />
          </main>
        </div>
      </div>
    </>
  );
}
