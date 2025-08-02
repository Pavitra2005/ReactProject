import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Recipes.css'; 

const DietMeals = () => {
  const navigate = useNavigate();

  const handleExploreClick = (route) => {
    navigate(route); 
  };

  return (
    <div className="diet-meals-container">
      <h1>Diet Recipes</h1>
      <div className="meals-grid">
        {/* Breakfast Card */}
        <div className="meal-card">
          <img
            src="https://irepo.primecp.com/2016/03/271035/Healthy-Breakfast-Recipes_ExtraLarge1000_ID-1545265.jpg?v=1545265"
            alt="Breakfast"
            className="meal-image"
          />
          <h2>Breakfast Recipes</h2>
          <h3>Start your day with a healthy meal.</h3>
          <button
            className="explore-button"
            onClick={() => handleExploreClick('/Breakfast')}
          >
            Explore Now
          </button>
        </div>

        {/* Lunch Card */}
        <div className="meal-card">
          <img
            src="https://cdn.loveandlemons.com/wp-content/uploads/2018/01/lunch-ideas.jpg"
            alt="Lunch"
            className="meal-image"
          />
          <h2>Lunch Recipes</h2>
          <h3>Refuel your body with a balanced lunch.</h3>
          <button
            className="explore-button"
            onClick={() => handleExploreClick('/Lunch')}
          >
            Explore Now
          </button>
        </div>

        {/* Dinner Card */}
        <div className="meal-card">
          <img
            src="https://everydaynourishingfoods.com/wp-content/uploads/2021/03/Indian-dinner-recipes-1024x1024.jpg"
            alt="Dinner"
            className="meal-image"
          />
          <h2>Dinner Recipes</h2>
          <h3>End your day with a light and nutritious dinner.</h3>
          <button
            className="explore-button"
            onClick={() => handleExploreClick('/dinner')}
          >
            Explore Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default DietMeals;
