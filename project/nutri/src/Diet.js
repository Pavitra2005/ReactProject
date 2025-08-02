import React from 'react';

// Health Conditions Data (with images)
const healthConditions = [
  {
    title: 'Diabetes',
    image: 'https://julianhealthcare.com/wp-content/uploads/2019/07/Diabetes.jpg', // Replace with actual image URL
    description: 'Diabetes is a chronic condition that affects how the body processes blood sugar (glucose). A balanced diet is important for managing blood sugar levels.',
    dietRecommendations: 'Foods rich in fiber, whole grains, lean proteins, and healthy fats. Avoid sugary snacks and refined carbs.',
  },
  {
    title: 'Heart Disease',
    image: 'https://tse1.mm.bing.net/th?id=OIP.-iYRf1-qeL0X4UDZGcwLfAHaE8&pid=Api&P=0&h=180', // Replace with actual image URL
    description: 'Heart disease refers to a range of conditions that affect the heart, including coronary artery disease, heart attacks, and stroke.',
    dietRecommendations: 'Focus on a heart-healthy diet with plenty of fruits, vegetables, whole grains, lean proteins, and healthy fats like omega-3 fatty acids.',
  },
  {
    title: 'Hypertension (High Blood Pressure)',
    image: 'https://assets-global.website-files.com/5ee7039040ea6efb80d7521c/5feaf9f8efcd075e94c5aaba_Hypertension-and-Pregnancy-Know-the-Facts.jpg',
    description: 'Hypertension occurs when the force of the blood against the artery walls is too high. It can lead to serious health problems like heart disease.',
    dietRecommendations: 'Limit sodium intake, eat potassium-rich foods, and consume a balanced diet with lots of fruits and vegetables.',
  },
  {
    title: 'Celiac Disease',
    image: 'https://encoredocs.com/wp-content/uploads/2020/02/Celiac-Disease.jpg', // Replace with actual image URL
    description: 'Celiac disease is an autoimmune disorder where ingesting gluten damages the small intestine. It requires a gluten-free diet.',
    dietRecommendations: 'Eliminate gluten from your diet. Choose gluten-free grains, vegetables, fruits, and lean proteins.',
  },
  {
    title: 'Obesity',
    image: 'https://thumbs.dreamstime.com/z/obesity-concept-25634610.jpg',
    description: 'Obesity is a condition where excessive fat has accumulated to the point where it may negatively affect health.',
    dietRecommendations: 'Focus on portion control, regular physical activity, and a diet rich in vegetables, lean proteins, and whole grains.',
  },
  {
    title: 'Irritable Bowel Syndrome (IBS)',
    image: 'https://datacenter.medinformer.co.za/images/brochures/irritablebowelsyndrome-ibs.jpg', // Replace with actual image URL
    description: 'IBS is a digestive disorder that affects the large intestine and can cause symptoms like bloating, cramps, and diarrhea or constipation.',
    dietRecommendations: 'Avoid trigger foods, such as high-fat and spicy foods, and eat smaller, more frequent meals that include high-fiber foods.',
  },
  {
    title: 'Arthritis',
    image: 'https://images.news18.com/ibnlive/uploads/2022/10/arthritis-day-2022-166550801216x9.jpg', // Replace with actual image URL
    description: 'Arthritis refers to inflammation in the joints, which can cause pain and stiffness. Proper nutrition can help manage symptoms.',
    dietRecommendations: 'Incorporate anti-inflammatory foods like omega-3-rich fish, berries, leafy greens, and nuts.',
  },
  {
    title: 'Anemia',
    image: 'https://bestratedhealth.com/wp-content/uploads/2023/02/Anemia-1.jpg', // Replace with actual image URL
    description: 'Anemia occurs when you don’t have enough healthy red blood cells to carry oxygen throughout your body.',
    dietRecommendations: 'Eat iron-rich foods like lean meats, beans, lentils, and spinach. Combine iron with Vitamin C to enhance absorption.',
  }
];

const HealthConditions = () => {
  return (
    <div style={styles.container}>
      <h1 style={styles.header}>Health Conditions and Nutrition</h1>
      <div style={styles.conditionsContainer}>
        {healthConditions.map((condition, index) => (
          <div key={index} style={styles.conditionCard}>
            <img
              src={condition.image}
              alt={condition.title}
              style={styles.conditionImage}
            />
            <div style={styles.cardContent}>
              <h3 style={styles.conditionTitle}>{condition.title}</h3>
              <p style={styles.conditionDescription}>{condition.description}</p>
              <h4 style={styles.dietHeader}>Diet Recommendations:</h4>
              <p style={styles.dietDescription}>{condition.dietRecommendations}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: '40px 20px',
    fontFamily: 'Arial, sans-serif',
    backgroundColor: '#f4f7fc',
    minHeight: '100vh',
  },
  header: {
    textAlign: 'center',
    fontSize: '2.5rem',
    marginBottom: '30px',
    fontWeight: 'bold',
  },
  conditionsContainer: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
    gap: '30px',
    justifyItems: 'center',
  },
  conditionCard: {
    width: '100%',
    backgroundColor: '#fff',
    borderRadius: '10px',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
    overflow: 'hidden',
    transition: 'transform 0.3s ease-in-out',
  },
  conditionCardHover: {
    transform: 'scale(1.05)',
  },
  conditionImage: {
    width: '100%',
    height: '200px',
    objectFit: 'cover',
    borderTopLeftRadius: '10px',
    borderTopRightRadius: '10px',
  },
  cardContent: {
    padding: '20px',
  },
  conditionTitle: {
    fontSize: '1.5rem',
    fontWeight: 'bold',
    color: '#333',
    marginBottom: '10px',
  },
  conditionDescription: {
    fontSize: '1rem',
    color: '#666',
    marginBottom: '15px',
  },
  dietHeader: {
    fontSize: '1.2rem',
    fontWeight: 'bold',
    color: '#4CAF50',
    marginBottom: '5px',
  },
  dietDescription: {
    fontSize: '1rem',
    color: '#333',
  },
};

export default HealthConditions;
