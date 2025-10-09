import React, { useState, useEffect } from "react";

const Start = () => {
  const [activated, setActivated] = useState(false);

  useEffect(() => {
    // функция для включения fullscreen
    const enableFullscreen = async () => {
      try {
        await document.documentElement.requestFullscreen();
        setActivated(true);
      } catch (err) {
        console.warn("Fullscreen не удалось включить:", err);
      }
    };

    // слушаем первый клик или нажатие клавиши
    const handleUserAction = () => {
      enableFullscreen();
      window.removeEventListener("click", handleUserAction);
      window.removeEventListener("keydown", handleUserAction);
    };

    window.addEventListener("click", handleUserAction);
    window.addEventListener("keydown", handleUserAction);

    return () => {
      window.removeEventListener("click", handleUserAction);
      window.removeEventListener("keydown", handleUserAction);
    };
  }, []);

  return (
    <>
      {!activated && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,1)",
            color: "white",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            flexDirection: "column",
            zIndex: 9999,
          }}
        >
          <h2>Добро пожаловать!</h2>
          <p>Нажмите любую клавишу или кликните, чтобы включить полноэкранный режим</p>
        </div>
      )}
{/* 
      <p className="name">ALLIANCE</p>
      <div className="rprp">
        <p>Right People</p>
        <img src="/assets/Alliance.png" alt="photo" />
        <p>Right Place</p>
      </div> */}
    </>
  );
};

export default Start;
