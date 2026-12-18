import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import Footer from "./components/footer";
import Pendidikan from "./sections/Pendidikan";
import Pelatihan from "./sections/Pelatihan";
import Projects from "./sections/project";
function App() {
  return (
    <div className="container-fluids">
      <Navbar />
      <Hero />
      <Pendidikan />
      <Pelatihan />
      <Projects />
      <Footer />
    </div>
  );
}

export default App;
