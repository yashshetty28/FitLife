import React from "react";
import "../styles/Home.css";

function Home() {
  const quotes = [
    "Fitness is not about being better than someone else, it’s about being better than you used to be.",
    "Eat clean, stay fit, and have a burger to stay sane.",
    "Don’t stop until you’re proud.",
    "Discipline is the best form of self-love."
  ];

  const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];

  return (
    <div className="home">
      <h1>Welcome to FitLife</h1>
      <p>Your personal fitness and diet planner.</p>
      <div className="banner">
        <h2>{randomQuote}</h2>
      </div>
    </div>
  );
}

export default Home;
