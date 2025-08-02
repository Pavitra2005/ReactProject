import React from 'react';
import './Nutrition.css'; 

const nutritionData = [
  {
    name: 'Carbohydrates',
    description: 'Primary source of energy.',
    image: 'https://twigscafe.com/wp-content/uploads/2021/09/healthy-products-sources-of-carbohydrates-.jpg', 
  },
  {
    name: 'Proteins',
    description: 'Essential for building and repairing tissues.',
    image: 'https://www.verywellhealth.com/thmb/P6T-yEHRfWJdtHoZXYdaYGjKSzc=/2121x1414/filters:no_upscale():max_bytes(150000):strip_icc()/GettyImages-1145581060-c6f3afa5f308461cab0a77d79a51c68a.jpg',
  },
  {
    name: 'Fats',
    description: 'Provide long-term energy and support cell function.',
    image: 'https://pi-nutrition.com/wp-content/uploads/2019/03/eat-fat.jpg', 
  },
  {
    name: 'Vitamins',
    description: 'Essential for immune function and overall health.',
    image: 'https://antiagewellness.com/wp-content/uploads/2020/01/vitamins.jpg', 
  },
  {
    name: 'Minerals',
    description: 'Support various bodily functions, including bone health.',
    image: 'https://3.bp.blogspot.com/-XRzTTyAZ3Ug/XCROXFCewbI/AAAAAAAABvU/VjR_askdaHMGtpiLR6R8y1aSvM23FKddQCLcBGAs/s1600/PicsArt_12-26-12.35.59.jpg', 
  },
  {
    name: 'Fiber',
    description: 'Important for digestive health and regulating blood sugar.',
    image: 'https://maxliving.com/wp-content/uploads/2020/11/fiber_rich_foods.jpg',
  },
  {
    name: 'Fatty Acids',
    description: 'Omega-3s support brain function, and promote heart health Omega-6s are important for skin and hair growth.',              
    image: 'https://i0.wp.com/www.additudemag.com/wp-content/uploads/2017/11/Explore-Treatments_Omega-3-Foods_Healthy-food-heart_ts-640143244-cropped.jpeg',
  },
  {
    name: 'Cholesterol',
    description: 'Essential for hormone production and cell membrane structure.',
    image: 'https://www.nutritionfact.in/wp-content/uploads/2022/03/cholesterol-food-copy.jpg',
  },
];

const Nutrition = () => {
  return (
    <div className="nutrition-container">
      <h1>Nutrition Information</h1>
      <div className="nutrition-list">
        {nutritionData.map((nutrient, index) => (
          <div className="nutrition-item" key={index}>
            <img
              src={nutrient.image}
              alt={nutrient.name}
              className="nutrition-image"
            />
            <h2>{nutrient.name}</h2>
            <p>{nutrient.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Nutrition;
