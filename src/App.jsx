import { useEffect, useState } from "react";

import About from "./components/About";
import AppScreensCarousel from "./components/AppScreensCarousel";
import Hero from "./components/Hero";
import NavBar from "./components/Navbar";
import Story from "./components/Story";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  const [deviceType, setDeviceType] = useState("desktop");

  useEffect(() => {
    const hasTouchPointer = window.matchMedia("(pointer: coarse)").matches;
    const hasMobileViewport = window.matchMedia("(max-width: 767px)").matches;
    const isMobileAgent = /Mobi|Android|iPhone|iPad|iPod/i.test(
      navigator.userAgent
    );

    setDeviceType(
      hasMobileViewport || (hasTouchPointer && isMobileAgent)
        ? "mobile"
        : "desktop"
    );
  }, []);

  return (
    <main
      data-device={deviceType}
      className="relative min-h-screen w-screen overflow-x-hidden"
    >
      <NavBar />
      <Hero />
      <About />
      <AppScreensCarousel />
      <Story />
      <Contact />
      <Footer />
    </main>
  );
}

export default App;
