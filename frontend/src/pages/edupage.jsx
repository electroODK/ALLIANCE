// src/pages/edupage.jsx
import React, { useRef, useState, useEffect } from "react";
import gsap from "gsap";

const Edu = ({ onSectionComplete }) => {
  const containerRef = useRef(null);
  const leftColRef = useRef(null);
  const flowRef = useRef(null);
  const contentRef = useRef(null);
  const positionsRef = useRef([]);
  const [index, setIndex] = useState(0);
  const [animating, setAnimating] = useState(false);

  const members = [
    { name: "Parizoda", role: "Vice-Education", about: "хороший человек." },
    { name: "Kamila", role: "Designer", about: "Создает UI/UX макеты и визуальный стиль." },
    { name: "Sardor", role: "Backend Developer", about: "Настраивает сервер, базы данных и API." },
    { name: "Malika", role: "Project Manager", about: "Следит за сроками и управляет процессом." },
    { name: "Umar", role: "QA Engineer", about: "Тестирует продукт и устраняет ошибки." },
    { name: "Nodir", role: "AI Specialist", about: "Отвечает за интеллектуальные алгоритмы." },
  ];

  // вычисляем позиции круга
  useEffect(() => {
    const computePositions = () => {
      const leftCol = leftColRef.current;
      const flowEl = flowRef.current;
      if (!leftCol || !flowEl) return;

      const rect = leftCol.getBoundingClientRect();
      const height = rect.height;
      const flowHeight = flowEl.offsetHeight;
      const topPad = 60;
      const bottomPad = 60;
      const available = Math.max(0, height - topPad - bottomPad - flowHeight);
      const step = available / (members.length - 1);
      positionsRef.current = members.map((_, i) => topPad + i * step);

      gsap.set(flowEl, { y: positionsRef.current[index] || 0 });
    };

    computePositions();
    window.addEventListener("resize", computePositions);
    return () => window.removeEventListener("resize", computePositions);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // универсальная функция перехода
  const changeMember = () => {
    if (animating) return;
    setAnimating(true);

    // если ещё есть следующий — показываем его
    if (index < members.length - 1) {
      const nextIndex = index + 1;
      const flow = flowRef.current;
      const content = contentRef.current;
      const y = positionsRef.current[nextIndex] ?? 0;

      const tl = gsap.timeline({
        onComplete: () => {
          setIndex(nextIndex);
          setAnimating(false);
        },
      });

      tl.to(flow, { y, duration: 0.7, ease: "power3.inOut" }, 0)
        .to(content, { opacity: 0, y: 30, duration: 0.3, ease: "power2.in" }, 0)
        .fromTo(content, { opacity: 0, y: -20 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, "+=0.05");
      return;
    }

    // если мы на последнем — проигрываем "финальную" анимацию, а затем уведомляем App
    const flow = flowRef.current;
    const content = contentRef.current;
    const tlEnd = gsap.timeline({
      onComplete: () => {
        setAnimating(false);
        // уведомляем App о завершении секции — он перейдёт дальше (bypassLocal)
        if (typeof onSectionComplete === "function") onSectionComplete();
      },
    });

    // небольшой bounce и подсветка карточки
    tlEnd.to(flow, { y: (positionsRef.current[index] ?? 0) + 20, duration: 0.22, ease: "power1.inOut" })
      .to(flow, { y: positionsRef.current[index] ?? 0, duration: 0.22, ease: "power1.inOut" })
      .to(content, { scale: 1.02, boxShadow: "0 20px 60px rgba(199,42,9,0.18)", duration: 0.2 }, 0)
      .to(content, { scale: 1, boxShadow: "none", duration: 0.2 });
  };

  // при клике по секции — все клики обрабатывает Edu (останавливаем всплытие)
  const handleClick = (e) => {
    e.stopPropagation();
    changeMember();
  };

  // стрелки вниз также сменяют участника, если не анимируем
  useEffect(() => {
    const handleKey = (e) => {
      if (animating) return;
      if (e.key === "ArrowDown") changeMember();
      if (e.key === "ArrowUp") {
        // можно добавить смену назад, если нужно
        if (index > 0) {
          setIndex((i) => i - 1);
          gsap.to(flowRef.current, { y: positionsRef.current[index - 1], duration: 0.6, ease: "power3.inOut" });
        }
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, animating]);

  // при изменении index — обновляем карточку (анимация входа)
  useEffect(() => {
    const content = contentRef.current;
    if (!content) return;
    gsap.fromTo(content, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.36, ease: "power3.out" });
  }, [index]);

  return (
    <section ref={containerRef} className="edu-section" onClick={handleClick} role="button" tabIndex={0}>
      <div className="left-col" ref={leftColRef}>
        <div className="red-line" />
        <div ref={flowRef} className="flow-element" />
      </div>

      <div className="info-col">
        <div ref={contentRef} className="info-box">
          <h2 className="member-name">{members[index].name}</h2>
          <p className="member-role">{members[index].role}</p>
          <p className="member-about">{members[index].about}</p>
        </div>
      </div>
    </section>
  );
};

export default Edu;
