import React, { useState } from "react";
import "../styles/Workout.css";

function Workout() {
  const [bmiCategory, setBmiCategory] = useState("");
  const [workoutPlan, setWorkoutPlan] = useState([]);

  const workouts = {
    Underweight: [
      "💪 Strength Training – Focus on muscle gain",
      "🥛 Protein shakes post-workout",
      "🧘 Light Yoga for flexibility"
    ],
    Normal: [
      "🏃 30 min Jogging",
      "💪 4-day Strength Training split",
      "🧘 Yoga once a week"
    ],
    Overweight: [
      "🏃 HIIT Cardio – 20 mins",
      "🏋 Resistance Band Training",
      "🚶 Evening Walk – 45 mins"
    ],
    Obese: [
      "🚶 Walking – 1 hour daily",
      "🚴 Cycling – Low intensity",
      "🧘 Breathing exercises & stretches"
    ]
  };

  const handleWorkout = () => {
    setWorkoutPlan(workouts[bmiCategory] || []);
  };

  return (
    <div className="workout">
      <h1>Workout Planner</h1>
      <select onChange={(e) => setBmiCategory(e.target.value)}>
        <option value="">Select your BMI Category</option>
        <option value="Underweight">Underweight</option>
        <option value="Normal">Normal</option>
        <option value="Overweight">Overweight</option>
        <option value="Obese">Obese</option>
      </select>
      <button onClick={handleWorkout}>Get Workout Plan</button>

      <div className="workout-cards">
        {workoutPlan.map((work, index) => (
          <div className="card" key={index}>{work}</div>
        ))}
      </div>
    </div>
  );
}

export default Workout;
