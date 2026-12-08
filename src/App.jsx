import Header from "./components/header/Header";
import Main from "./components/main/Main";
import About from "./components/about/About";
import Projects from "./components/project/Project";
import Contact from "./components/contact/Contact";
import Footer from "./components/footer/Footer";
import TechBackground from "./components/background/TechBackground";
import ScrollProgress from "./components/ui/ScrollProgress";
import BackToTop from "./components/ui/BackToTop";

function App() {
  return (
    <>
      <a
        href="#contenido-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-xl focus:bg-surface-card focus:px-space-md focus:py-3 focus:font-label-md focus:text-label-md focus:text-text-primary focus:shadow-card focus:backdrop-blur-xl"
      >
        Saltar al contenido
      </a>

      <ScrollProgress />
      <TechBackground />
      <Header />

      <main
        id="contenido-principal"
        tabIndex={-1}
        className="relative z-10 min-h-[calc(100vh-80px)] w-full pt-20"
      >
        <div className="relative flex w-full flex-col overflow-hidden">
          {/* Malla de luz atmosférica conservada sobre el fondo tecnológico */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
            <div className="absolute left-1/4 top-12 h-96 w-96 rounded-full bg-primary-container/20 blur-[130px]" />
            <div className="absolute right-10 top-96 h-[28rem] w-[28rem] rounded-full bg-purple-vibrant/15 blur-[150px]" />
            <div className="absolute left-10 top-[48rem] h-80 w-80 rounded-full bg-cyan-neon/15 blur-[120px]" />
            <div className="absolute bottom-64 right-1/3 h-[32rem] w-[32rem] rounded-full bg-primary/10 blur-[160px]" />
          </div>

          <Main />
          <About />
          <Projects />
          <Contact />
        </div>
      </main>

      <Footer />
      <BackToTop />
    </>
  );
}

export default App;
