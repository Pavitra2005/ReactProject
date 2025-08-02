import React from 'react';
import './Lunch.css'; 


const Recipe = ({ name, image, ingredients, instructions }) => {
  return (
    <div className="recipe-card">
      <h2>{name}</h2>
      <img src={image} alt={name} className="recipe-image" />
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

// Main Component
const Lunch = () => {
  const recipes = [
    {
      name: "Grilled Chicken Salad",
      image: "https://gimmesomegrilling.com/wp-content/uploads/2021/05/Grilled-Chicken-Salad-Recipe-Square.jpg", 
      ingredients: [
        "1 cup mixed greens",
        "1 grilled chicken breast",
        "1/4 cup cherry tomatoes",
        "1/4 avocado",
        "2 tbsp olive oil",
        "1 tbsp balsamic vinegar",
      ],
      instructions:
        "Combine greens, tomatoes, and avocado in a bowl. Slice the grilled chicken and place it on top. Drizzle with olive oil and balsamic vinegar.",
    },
    {
      name: "Quinoa Veggie Bowl",
      image: "https://www.mondaycampaigns.org/wp-content/uploads/2020/03/QuickQuinoaVeggieBowl-small-scaled.jpg", 
      ingredients: [
        "1 cup cooked quinoa",
        "1/2 cup steamed broccoli",
        "1/4 cup roasted sweet potato",
        "1 tbsp tahini",
        "1 tbsp lemon juice",
        "Salt and pepper to taste",
      ],
      instructions:
        "Arrange quinoa, broccoli, and sweet potato in a bowl. Mix tahini and lemon juice to create a dressing. Pour the dressing over the bowl and season with salt and pepper.",
    },
    {
      name: "Turkey Wrap",
      image: "https://media.fooducate.com/lists/images/581BD0E1-9790-1189-4247-B4731BBBBAC8-2847.jpeg", 
      ingredients: [
        "1 whole-grain tortilla",
        "3 slices turkey breast",
        "1/4 cup spinach",
        "2 slices cucumber",
        "1 tbsp hummus",
      ],
      instructions:
        "Spread hummus on the tortilla. Add turkey, spinach, and cucumber. Roll the tortilla tightly and slice in half before serving.",
    },
    {
      name: 'Lentil and Vegetable Soup',
      image: "https://westcoastfood.ca/wp-content/uploads/2020/01/gourmetwarehouse-heartyvegetablelentilsoup.jpg", 
      ingredients: [
        "1 cup dried lentils, rinsed",
        "1 carrot, peeled and chopped",
        "1 onion, chopped",
        "2 garlic cloves, minced",
        "Salt and pepper to taste",
      ],
      instructions:
        "Prepare the Vegetables,Add the Spices,Add the Lentils and Tomatoes,Simmer,Serve",
    },
  ];

  return (
    <div className="lunch-container">
      {recipes.map((recipe, index) => (
        <Recipe key={index} {...recipe} />
      ))}
    </div>
  );
};

export default Lunch;
