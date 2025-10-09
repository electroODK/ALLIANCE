import React, { useRef, useState, useEffect } from "react";
import gsap from "gsap";

const President = () => {
  const slides = useRef([]);
  const [current, setCurrent] = useState(0);
  const isAnimating = useRef(false);

  // Показываем первый слайд и проигрываем его анимацию
  useEffect(() => {
    gsap.set(slides.current, { opacity: 0, scale: 0.9 });
    showSlide(0);
  }, []);

  // ====== функция анимации контента внутри слайда ======
  const animateSlide = (slideEl) => {
    return new Promise((resolve) => {
      const tl = gsap.timeline({ onComplete: resolve });
      const items = slideEl.querySelectorAll(".fade-up");

      tl.fromTo(
        items,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.2,
          ease: "power3.out",
        }
      );
    });
  };

  // ====== показать слайд ======
  const showSlide = async (index) => {
    gsap.to(slides.current[index], {
      opacity: 1,
      scale: 1,
      duration: 0.8,
      ease: "power3.out",
    });

    await animateSlide(slides.current[index]);
  };

  // ====== перелистывание ======
  const changeSlide = async (direction = "next") => {
    if (isAnimating.current) return;
    isAnimating.current = true;

    let nextIndex = direction === "next" ? current + 1 : current - 1;
    if (nextIndex >= slides.current.length) nextIndex = 0;
    if (nextIndex < 0) nextIndex = slides.current.length - 1;

    const tl = gsap.timeline({
      onComplete: async () => {
        setCurrent(nextIndex);
        await showSlide(nextIndex); // ждём окончания всех внутренних анимаций
        isAnimating.current = false;
      },
    });

    tl.to(slides.current[current], {
      opacity: 0,
      scale: 0.8,
      duration: 0.8,
      ease: "power3.inOut",
    }).set(slides.current[nextIndex], { opacity: 0, scale: 0.9 });
  };

  // ====== события клика и стрелок ======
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
      <h1 className="president-title fade-up">PRESIDENT TEAM</h1>

      <div className="slides-container">
        {/* СЛАЙД 1 */}
        <div
          ref={(el) => (slides.current[0] = el)}
          className="slide cyan-slide"
        >
          <h2 className="fade-up">Amir</h2>
          <p className="role fade-up">President of ALLIANCE</p>
          <p className="desc fade-up">
            Руководитель команды и стратегического направления проекта.
            Определяет цели, вдохновляет участников и объединяет идеи для успеха
            ALLIANCE.
          </p>
        </div>

        {/* СЛАЙД 2 */}
        <div
          ref={(el) => (slides.current[1] = el)}
          className="slide purple-slide"
        >
          <h2 className="fade-up">Dilshod</h2>
          <p className="role fade-up">Vice President</p>
          <p className="desc fade-up">
            Курирует внутренние процессы и помогает реализовывать стратегические
            инициативы. Следит за выполнением задач и координирует
            взаимодействие команд.
          </p>
        </div>
      </div>

      <div className="president-glow" />
    </section>
  );
};

export default President;
