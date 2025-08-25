import React, { useState } from "react";
import "../styles/BMI.css";

function BMI() {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [bmi, setBmi] = useState(null);
  const [category, setCategory] = useState("");

  const calculateBMI = () => {
    if (weight > 0 && height > 0) {
      const h = height / 100;
      const result = (weight / (h * h)).toFixed(2);
      setBmi(result);

      if (result < 18.5) setCategory("Underweight");
      else if (result < 25) setCategory("Normal");
      else if (result < 30) setCategory("Overweight");
      else setCategory("Obese");
    }
  };

  return (
    <div className="bmi-container">
      <h1>BMI Calculator</h1>
      <input type="number" placeholder="Weight (kg)" value={weight} onChange={(e) => setWeight(e.target.value)} />
      <input type="number" placeholder="Height (cm)" value={height} onChange={(e) => setHeight(e.target.value)} />
      <button onClick={calculateBMI}>Calculate</button>

      {bmi && (
        <div className="result">
          <p>Your BMI: {bmi} – <strong>{category}</strong></p>
          <p>
            {category === "Underweight" && "You need more protein & calorie-rich foods."}
            {category === "Normal" && "Great job! Maintain your balanced diet & workout."}
            {category === "Overweight" && "Focus on calorie deficit & cardio."}
            {category === "Obese" && "Consult a doctor, follow a strict diet & exercise."}
          </p>
        </div>
      )}
    </div>
  );
}

export default BMI;
