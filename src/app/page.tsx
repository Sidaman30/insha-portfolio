import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Portfolio from './components/Portfolio';
import Experience from './components/Experience';
import Education from './components/Education';
import Achievements from './components/Achievements';
import Skills from './components/Skills';
import Footer from './components/Footer';

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Portfolio />
        <Experience />
        <Education />
        <Achievements />
        <Skills />
      </main>
      <Footer />
    </>
  );
}
