import Footer from "./components/layout/Footer";
import Navbar from "./components/layout/Navbar";
import About from "./components/sections/About";
import Faq from "./components/sections/Faq";
import Hero from "./components/sections/Hero";
import Membership from "./components/sections/Membership";
import WhatsappButton from "./components/ui/WhatsappButton";

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <About/>
        <Membership />
        <Faq/>
      </main>
      <Footer/>
      <WhatsappButton/>

    </>
  );
}

export default App;