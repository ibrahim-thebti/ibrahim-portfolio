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
import CustomCursor from './components/CustomCursor/CustomCursor';
import { Analytics } from "@vercel/analytics/react";
import { useCallback, useRef, useState } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import Loader from "./components/Loader/Loader";
import './App.css';

gsap.registerPlugin(useGSAP);

function shouldShowLoader() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;

    try {
        if (window.sessionStorage.getItem("portfolio-loader-seen") === "true") {
            return false;
        }

        window.sessionStorage.setItem("portfolio-loader-seen", "true");
        return true;
    } catch (error) {
        console.warn("Unable to save the loading screen session state.", error);
        return true;
    }
}

function App() {
    const [isLoading, setIsLoading] = useState(shouldShowLoader);
    const [isHomeReady, setIsHomeReady] = useState(() => !isLoading);
    const introTimelineRef = useRef(null);
    const finishIntro = useCallback(() => {
        introTimelineRef.current = null;
        setIsLoading(false);
        setIsHomeReady(true);
    }, []);
    const skipIntro = useCallback(() => {
        if (introTimelineRef.current) {
            introTimelineRef.current.progress(1);
        } else {
            finishIntro();
        }
    }, [finishIntro]);

    useGSAP(
        () => {
            if (!isLoading) return;

            const loader = document.querySelector(".loader-overlay");
            const home = document.querySelector("#home");
            if (!loader || !home) {
                console.error("The loading screen or Home section is missing.");
                finishIntro();
                return;
            }

            try {
                const badge = loader.querySelectorAll(
                    ".brand-mark-edge, .brand-mark-badge",
                );
                const monogram = loader.querySelector(".brand-mark-monogram");
                const star = loader.querySelector(".brand-mark-star");
                const loaderLetters = loader.querySelectorAll(".loader-name-letter");
                const homeLetters = home.querySelectorAll(".hero-letter");
                const supportingContent = home.querySelectorAll(
                    ".hero-greeting, .hero-role, .hero-intro, .hero-focus, .hero-skill, .hero-actions > *",
                );
                const spark = home.querySelector(".hero-spark");
                const sparkTween = gsap.to(spark, {
                    rotation: 372,
                    duration: 40,
                    ease: "none",
                    repeat: -1,
                    paused: true,
                });
                const timeline = gsap.timeline({ onComplete: finishIntro });
                introTimelineRef.current = timeline;

                timeline.fromTo(
                    badge,
                    { scale: 0.55, rotation: -24, transformOrigin: "50% 50%" },
                    { scale: 1, rotation: 0, duration: 0.5, ease: "back.out(1.7)" },
                );
                timeline.fromTo(
                    monogram,
                    { y: 8, opacity: 0 },
                    { y: 0, opacity: 1, duration: 0.32, ease: "power2.out" },
                    0.28,
                );
                timeline.fromTo(
                    star,
                    {
                        scale: 0,
                        rotation: -35,
                        opacity: 0,
                        transformOrigin: "50% 50%",
                    },
                    {
                        scale: 1,
                        rotation: 0,
                        opacity: 1,
                        duration: 0.28,
                        ease: "back.out(2.4)",
                    },
                    0.62,
                );
                timeline.fromTo(
                    loaderLetters,
                    { y: 10, opacity: 0 },
                    {
                        y: 0,
                        opacity: 1,
                        duration: 0.28,
                        stagger: 0.045,
                        ease: "power2.out",
                    },
                    0.88,
                );
                timeline.to(
                    loader,
                    {
                        yPercent: -100,
                        duration: 0.65,
                        ease: "power3.inOut",
                    },
                    ">",
                );
                timeline.fromTo(
                    homeLetters,
                    { yPercent: 110, opacity: 0 },
                    {
                        yPercent: 0,
                        opacity: 1,
                        duration: 0.48,
                        stagger: 0.03,
                        ease: "power3.out",
                        onStart: () => {
                            gsap.set(homeLetters, { visibility: "visible" });
                        },
                    },
                    "<0.2",
                );
                timeline.set(spark, { visibility: "visible" }, "<");
                timeline.call(() => sparkTween.play(), null, "<");
                timeline.fromTo(
                    supportingContent,
                    { y: 14, opacity: 0 },
                    {
                        y: 0,
                        opacity: 1,
                        duration: 0.36,
                        stagger: 0.04,
                        ease: "power2.out",
                        onStart: () => {
                            gsap.set(supportingContent, {
                                visibility: "visible",
                            });
                        },
                    },
                    "<0.15",
                );
            } catch (error) {
                console.error("The loading and Home animations could not start.", error);
                finishIntro();
            }
        },
        { dependencies: [isLoading, finishIntro], revertOnUpdate: true },
    );

    return (
        <>
        <CanvasBackground />
        <CustomCursor />
        <NavBar />
        <Home isReady={isHomeReady} />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Certs />
        <Contact />
        <Footer />
        <Analytics />
        {isLoading && (
            <Loader onSkip={skipIntro} />
        )}
        </>
    )
}
export default App;