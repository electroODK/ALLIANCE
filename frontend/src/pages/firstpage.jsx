import React from 'react';
import Alliance from '../assets/Alliance.png';
const Home = () => {
  return (
    <>
      <div className="home">
        <p className="name">ALLIANCE</p>
        <div className="rprp">
          <p className="red-text">Right People</p>
          <img className="Alliance-photo" src={Alliance} alt="photo" />
          <p className="red-text">Right Place</p>
        </div>
      </div>
    </>
  );
};

export default Home;
