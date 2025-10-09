import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import Start from "./pages/Start";
import Home from "./pages/firstpage";
import President from "./pages/presidentpage";
import Edu from "./pages/edupage";
import Sleo from "./pages/sleopage";
import Sport from "./pages/sportpage";

const App = () => {
  const sections = useRef([]);
  const [current, setCurrent] = useState(0);
  const isAnimating = useRef(false);

  // Слайды с локальным управлением (например, Edu)
  const localControlledSlides = [3];

  useEffect(() => {
    // Скрываем все, показываем старт
    gsap.set(sections.current, { x: "100%", opacity: 0 });
    gsap.set(sections.current[0], { x: "0%", opacity: 1 });

    // После старта — моментальный переход к Home без анимации
    const timer = setTimeout(() => {
      gsap.set(sections.current[0], { x: "100%", opacity: 0 });
      gsap.set(sections.current[1], { x: "0%", opacity: 1 });
      setCurrent(1);
    }, 2500); // время показа стартового экрана

    return () => clearTimeout(timer);
  }, []);

  const runSlideAnimation = (index) => {
    const el = sections.current[index];
    if (!el) return Promise.resolve();

    return new Promise((resolve) => {
      // ❌ Не анимируем Home (index = 1)
      if (index === 1) {
        resolve();
        return;
      }

      const items = el.querySelectorAll(".fade-up");
      if (!items.length) return resolve();

      const tl = gsap.timeline({ onComplete: resolve });
      tl.fromTo(
        items,
        { y: 80, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.25, duration: 0.8, ease: "power3.out" }
      );
    });
  };

  const changeSlide = async (direction = "next", options = { bypassLocal: false }) => {
    if (isAnimating.current) return;
    if (!options.bypassLocal && localControlledSlides.includes(current)) return;

    isAnimating.current = true;

    let nextIndex = direction === "next" ? current + 1 : current - 1;
    if (nextIndex >= sections.current.length) nextIndex = 0;
    if (nextIndex < 0) nextIndex = sections.current.length - 1;

    const currentSlide = sections.current[current];
    const nextSlide = sections.current[nextIndex];

    const swipeDir = direction === "next" ? -100 : 100;
    const enterDir = direction === "next" ? 100 : -100;

    const tl = gsap.timeline({
      onComplete: async () => {
        setCurrent(nextIndex);
        await runSlideAnimation(nextIndex); // не запустится для Home
        isAnimating.current = false;
      },
    });

    tl.to(currentSlide, {
      x: `${swipeDir}%`,
      opacity: 0,
      duration: 0.8,
      ease: "power3.inOut",
    })
      .set(nextSlide, { x: `${enterDir}%`, opacity: 0 })
      .to(nextSlide, {
        x: "0%",
        opacity: 1,
        duration: 0.8,
        ease: "power3.out",
      });
  };

  // глобальные клики и стрелки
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

  // Callback от Edu
  const handleSectionComplete = () => {
    changeSlide("next", { bypassLocal: true });
  };

  return (
    <main className="app-container">
      {/* 0 — Start */}
      <div ref={(el) => (sections.current[0] = el)} className="slide-wrapper">
        <Start />
      </div>

      {/* 1 — Home (без анимации) */}
      <div ref={(el) => (sections.current[1] = el)} className="slide-wrapper">
        <Home />
      </div>

      {/* 2 — President */}
      <div ref={(el) => (sections.current[2] = el)} className="slide-wrapper">
        <President />
      </div>

      {/* 3 — Edu */}
      <div ref={(el) => (sections.current[3] = el)} className="slide-wrapper">
        <Edu onSectionComplete={handleSectionComplete} />
      </div>

      {/* 4 — Sleo */}
      <div ref={(el) => (sections.current[4] = el)} className="slide-wrapper">
        <Sleo />
      </div>

      {/* 5 — Sport */}
      <div ref={(el) => (sections.current[5] = el)} className="slide-wrapper">
        <Sport />
      </div>
    </main>
  );
};

export default App;
