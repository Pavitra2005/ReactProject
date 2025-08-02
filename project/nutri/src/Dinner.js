
import React from 'react';
import './Dinner.css'; 


const recipes = [
    {
        id: 1,
        title: 'Quinoa Salad',
        image: 'https://www.californiastrawberries.com/wp-content/uploads/2021/06/strawberry-quinoa-salad-2.jpg', 
        description: 'A refreshing salad made with quinoa, fresh vegetables, and a light vinaigrette.',
      },
      {
        id: 2,
        title: 'Grilled Salmon with Asparagus',
        image: 'https://realfood.tesco.com/media/images/112792-Pave-Grilled-Salmon-Asparagus-HERO-eed8917e-e7ea-4334-88d5-505494931f3d-0-472x310.jpg', 
        description: 'Perfectly grilled salmon served with tender asparagus spears.',
      },
    {
    id: 3,
    title: 'Vegetable Stir Fry',
    image: 'https://recipe30.com/wp-content/uploads/2021/08/Asian-stirfried-vegetables.jpg', 
    description: 'A quick and easy stir fry with a mix of colorful vegetables.',
    },
];

const RecipeCard = ({ recipe }) => (
  <div className="recipe-card">
    <img src={recipe.image} alt={recipe.title} className="recipe-image" />
    <h3>{recipe.title}</h3>
    <p>{recipe.description}</p>
  </div>
);


const Dinner = () => (
  <div className="app">
    <h1>Dinner Recipes</h1>
    <div className="recipe-list">
      {recipes.map((recipe) => (
        <RecipeCard key={recipe.id} recipe={recipe} />
      ))}
    </div>
  </div>
);

export default Dinner;
