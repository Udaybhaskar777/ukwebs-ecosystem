import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/footer';
import WebBackground from './components/WebBackground';
import Home from './pages/Home';
import About from './pages/about';
import Services from './pages/services';
import Projects from './pages/projects';
import Pricing from './pages/pricing';
import Process from './pages/process';
import Faq from './pages/faq';
import Contact from './pages/contact';
import Admin from './pages/admin';
import BatchGenerator from './pages/BatchGenerator';

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col bg-[#F9F9FF] text-[#1A1B21] relative">
        <WebBackground />
        <Navbar />
        <main className="flex-1 relative z-10">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/process" element={<Process />} />
            <Route path="/faq" element={<Faq />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/batch-maker" element={<BatchGenerator />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;