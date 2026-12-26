import NavBar from './components/NavBar/NavBar';
import Home from './components/Home/home';
import About from './components/About/about';
import Skills from './components/Skills/skills';
import Projects from './components/Projects/projects';
import Education from './components/Education/education';
import Certs from './components/Certifications/certifications';
import Contact from './components/Contact/contact';
import Footer from './components/Footer/footer';
import CanvasBackground from './components/CanvasBackground/CanvasBackground';
import { Analytics } from "@vercel/analytics/react";
import './App.css';
function App() {
    return (
        <>
        <CanvasBackground />
        <NavBar />
        <Home />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Certs />
        <Contact />
        <Footer />
        <Analytics />
        </>
    )
}
export default App;