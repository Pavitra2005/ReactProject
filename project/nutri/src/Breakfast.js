import React from 'react';
import './Breakfast.css'; 

const Recipe = ({ name, image, ingredients, instructions }) => {
  return (
    <div className="recipe-card">
      <h2>{name}</h2>
      <img src={image} alt={name} />
      <h3>Ingredients:</h3>
      <ul>
        {ingredients.map((ingredient, index) => (
          <li key={index}>{ingredient}</li>
        ))}
      </ul>
      <h3>Instructions:</h3>
      <p>{instructions}</p>
    </div>
  );
};

const Breakfast = () => {
  const recipes = [
    {
      name: "Pancakes",
      image: "https://4.bp.blogspot.com/-K3OlqwfuuG4/UeF9Wi0RyBI/AAAAAAAAA24/f46uloxkYqI/s1600/favorite+pancakes2.jpg", 
      ingredients: ["1 cup flour", "2 tbsp sugar", "1 tsp baking powder", "1 cup milk", "1 egg"],
      instructions: "Mix all ingredients together. Cook on a skillet until golden brown on both sides.",
    },
    {
      name: "Avocado Toast",
      image: "https://www.thespruceeats.com/thmb/dfa8Uq14SlF33FCAsPbDZVHp9bE=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/avocado-toast-4174244-hero-03-d9d005dc633f44889ba5385fe4ebe633.jpg", 
      ingredients: ["1 slice bread", "1/2 avocado", "Salt", "Pepper"],
      instructions: "Toast the bread. Mash the avocado and spread it on the toast. Add salt and pepper to taste.",
    },
    {
      name: "Smoothie Bowl",
      image: "https://www.kimscravings.com/wp-content/uploads/2017/06/smoothie-bowl-resized-2-610x915.jpg", 
      ingredients: ["1 cup frozen berries", "1 banana", "1/2 cup yogurt", "Toppings of choice"],
      instructions: "Blend the berries, banana, and yogurt. Pour into a bowl and top with your favorite toppings.",
    },
    {
      name: "High-Protein Omelette ",
      image: "https://www.liveeatlearn.com/wp-content/uploads/2022/03/cottage-cheese-onelette-vert.jpg", 
      ingredients: ["3 large egg whites", "1 whole egg", "1/4 cup chopped spinach", "Salt and pepper to taste"],
      instructions: "Whisk egg whites and a whole egg with salt and pepper, then pour over sautéed spinach.",
    },
  ];

  return (
    <div className="breakfast-container">
      {recipes.map((recipe, index) => (
        <Recipe key={index} {...recipe} />
      ))}
    </div>
  );
};

export default Breakfast;
