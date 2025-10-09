import React, { useRef, useState, useEffect } from "react";
import gsap from "gsap";

const President = () => {
  const slides = useRef([]);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    gsap.set(slides.current, { opacity: 0, scale: 0.9 });
    gsap.to(slides.current[0], {
      opacity: 1,
      scale: 1,
      duration: 1,
      ease: "power3.out",
    });
  }, []);

  const changeSlide = (direction = "next") => {
    let nextIndex =
      direction === "next" ? current + 1 : current - 1;

    if (nextIndex >= slides.current.length) nextIndex = 0;
    if (nextIndex < 0) nextIndex = slides.current.length - 1;

    const tl = gsap.timeline();
    tl.to(slides.current[current], {
      opacity: 0,
      scale: 0.8,
      duration: 0.8,
      ease: "power3.inOut",
    }).to(
      slides.current[nextIndex],
      { opacity: 1, scale: 1, duration: 1, ease: "power3.out" },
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
    <section id="president" className="president-section">
      <div className="president-bg" />

      <h1 className="president-title">PRESIDENT TEAM</h1>

      <div className="slides-container">
        {/* Slide 1 */}
        <div ref={(el) => (slides.current[0] = el)} className="slide cyan-slide">
          <h2>Amir</h2>
          <p className="role">President of ALLIANCE</p>
          <p className="desc">
            Руководитель команды и стратегического направления проекта.
            Определяет цели, вдохновляет участников и объединяет идеи для успеха ALLIANCE.
          </p>
        </div>

        {/* Slide 2 */}
        <div ref={(el) => (slides.current[1] = el)} className="slide purple-slide">
          <h2>Dilshod</h2>
          <p className="role">Vice President</p>
          <p className="desc">
            Курирует внутренние процессы и помогает реализовывать стратегические инициативы.
            Следит за выполнением задач и координирует взаимодействие команд.
          </p>
        </div>
      </div>

      <div className="president-glow" />
    </section>
  );
};

export default President;
