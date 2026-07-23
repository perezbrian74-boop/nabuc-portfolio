import Header from "./components/Header";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import About from "./components/About";
import Process from "./components/Process";
import Contact from "./components/Contact";

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-r from-[#0c0b0b] to-[#285577] font-sans">
      <Header />
      <Hero />
      <Projects />
      <About />
      <Process />
      <Contact />
    </div>
  );
}

export default App;
