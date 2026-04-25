import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Machines from "./components/Machines";
import Products from "./components/Products";
import Menu from "./components/Menu";
import Stats from "./components/Stats";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="bg-[#3b2a25] text-white">
      <Navbar />
      <Hero />
      <About />
      <Machines />
      <Products />
      <Menu />
      <Stats />
      <Footer />
    </div>
  );
}

export default App;