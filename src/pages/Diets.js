import React, { useState } from "react";
import "../styles/Diet.css";

function Diet() {
  const [bmiCategory, setBmiCategory] = useState("");
  const [dietPlan, setDietPlan] = useState([]);

  const plans = {
    Underweight: [
      "Breakfast: Peanut butter toast + Milk",
      "Lunch: Rice + Chicken curry + Vegetables",
      "Snack: Nuts + Banana shake",
      "Dinner: Paneer + Roti + Salad"
    ],
    Normal: [
      "Breakfast: Oats with fruits",
      "Lunch: Grilled chicken + Brown rice + Salad",
      "Snack: Apple + Yogurt",
      "Dinner: Fish + Quinoa + Vegetables"
    ],
    Overweight: [
      "Breakfast: Smoothie + Eggs",
      "Lunch: Boiled veggies + Lentils + Brown rice",
      "Snack: Green tea + Nuts",
      "Dinner: Soup + Grilled tofu"
    ],
    Obese: [
      "Breakfast: Green tea + Sprouts",
      "Lunch: Steamed vegetables + Salad",
      "Snack: Herbal tea + Fruit",
      "Dinner: Low-carb soup + Grilled chicken breast"
    ]
  };

  const handlePlan = () => {
    setDietPlan(plans[bmiCategory] || []);
  };

  return (
    <div className="diet">
      <h1>Diet Planner</h1>
      <select onChange={(e) => setBmiCategory(e.target.value)}>
        <option value="">Select your BMI Category</option>
        <option value="Underweight">Underweight</option>
        <option value="Normal">Normal</option>
        <option value="Overweight">Overweight</option>
        <option value="Obese">Obese</option>
      </select>
      <button onClick={handlePlan}>Get Diet Plan</button>

      <ul>
        {dietPlan.map((meal, index) => (
          <li key={index}>{meal}</li>
        ))}
      </ul>
    </div>
  );
}

export default Diet;
