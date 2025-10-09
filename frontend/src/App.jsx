import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import Start from "./pages/Start";
import Home from "./pages/firstpage";
import President from "./pages/presidentpage.jsx";
import Edu from "./pages/edupage";
import Sleo from "./pages/sleopage";
import Sport from "./pages/sportpage";

const App = () => {
  const sections = useRef([]);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    gsap.set(sections.current, { opacity: 0, scale: 0.9 });
    gsap.to(sections.current[0], {
      opacity: 1,
      scale: 1,
      duration: 1,
      ease: "power3.out",
    });
  }, []);

  const changeSlide = (direction = "next") => {
    let nextIndex =
      direction === "next" ? current + 1 : current - 1;

    if (nextIndex >= sections.current.length) nextIndex = 0;
    if (nextIndex < 0) nextIndex = sections.current.length - 1;

    const tl = gsap.timeline();
    tl.to(sections.current[current], {
      opacity: 0,
      scale: 0.8,
      duration: 0.6,
      ease: "power3.inOut",
    }).to(
      sections.current[nextIndex],
      { opacity: 1, scale: 1, duration: 0.8, ease: "power3.out" },
      "<0.3"
    );

    setCurrent(nextIndex);
  };

  useEffect(() => {
    const handleClick = () => changeSlide("next");
    const handleKeyDown = (e) => {
      if (e.key === "ArrowRight") changeSlide("next");
      if (e.key === "ArrowLeft") changeSlide("prev");
    };

    window.addEventListener("click", handleClick);
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("click", handleClick);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [current]);

  return (
    <main className="app-container">
      <div ref={(el) => (sections.current[0] = el)} className="slide-wrapper">
        <Start />
      </div>

      <div ref={(el) => (sections.current[1] = el)} className="slide-wrapper">
        <Home />
      </div>

      <div ref={(el) => (sections.current[2] = el)} className="slide-wrapper">
        <President />
      </div>

      <div ref={(el) => (sections.current[3] = el)} className="slide-wrapper">
        <Edu />
      </div>

      <div ref={(el) => (sections.current[4] = el)} className="slide-wrapper">
        <Sleo />
      </div>

      <div ref={(el) => (sections.current[5] = el)} className="slide-wrapper">
        <Sport />
      </div>
    </main>
  );
};

export default App;
