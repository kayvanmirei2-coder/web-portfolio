import { About } from '@/components/About';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';
import { Hero } from '@/components/Hero';
import { Navbar } from '@/components/Navbar';
import { Process } from '@/components/Process';
import { Projects } from '@/components/Projects';
import { Services } from '@/components/Services';
import { Statistics } from '@/components/Statistics';

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <Services />
        <About />
        <Statistics />
        <Projects />
        <Process />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
