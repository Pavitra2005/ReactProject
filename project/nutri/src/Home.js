import React from 'react';
import { useNavigate } from 'react-router-dom'; 
import './Home.css'; 

const Home = () => {
  const navigate = useNavigate(); 

  const handleExploreClick = () => {
    navigate('/Diet'); 
  };

  return (
    <div className="homepage">
      <div className="overlay">
        <div className="content">
          <h1>Welcome to Nutriguide</h1>
          <p>Your ultimate guide to healthy eating and balanced nutrition.</p>
          <button className="cta-button" onClick={handleExploreClick}>
            Explore Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default Home;
