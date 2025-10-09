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
  const isAnimating = useRef(false); // флаг анимации

  useEffect(() => {
    // скрываем все
    gsap.set(sections.current, { x: "100%", opacity: 0 });
    // показываем первый
    gsap.set(sections.current[0], { x: "0%", opacity: 1 });

    // запускаем анимацию первого слайда (если есть)
    runSlideAnimation(0);
  }, []);

  const runSlideAnimation = (index) => {
    const el = sections.current[index];
    if (!el) return Promise.resolve();

    return new Promise((resolve) => {
      // пример локальной анимации (можно вызывать из компонента)
      const tl = gsap.timeline({ onComplete: resolve });
      tl.fromTo(
        el.querySelectorAll(".fade-up"),
        { y: 80, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.3, duration: 0.8, ease: "power3.out" }
      );
      // можно добавить дополнительные анимации под конкретный слайд
    });
  };

  const changeSlide = async (direction = "next") => {
    if (isAnimating.current) return; // если анимация идёт — не листаем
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
        await runSlideAnimation(nextIndex); // дождёмся анимации на новом слайде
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
