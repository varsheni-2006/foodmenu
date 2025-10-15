import React, { useState } from "react";

function App() {
  const [query, setQuery] = useState("");
  const [recipes, setRecipes] = useState([]);

  const fetchRecipes = async () => {
    if (!query.trim()) return;
    const url = `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`;
    try {
      const res = await fetch(url);
      const data = await res.json();
      setRecipes(data.meals || []);
    } catch (err) {
      console.error("Error fetching recipes:", err);
    }
  };

  return (
    <div style={{ fontFamily: "sans-serif", textAlign: "center", padding: "20px" }}>
      <h1>Recipe Finder App</h1>

      <input
        type="text"
        placeholder="Enter dish name (e.g. chicken, pasta)"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{ padding: "8px", width: "60%", borderRadius: "8px" }}
      />
      <button
        onClick={fetchRecipes}
        style={{ marginLeft: "10px", padding: "8px 15px", cursor: "pointer" }}
      >
        Search
      </button>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
          gap: "20px",
          marginTop: "30px",
        }}
      >
        {recipes.map((meal, i) => (
          <div
            key={i}
            style={{
              border: "1px solid #ccc",
              borderRadius: "12px",
              padding: "10px",
              boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
            }}
          >
            <img
              src={meal.strMealThumb}
              alt={meal.strMeal}
              style={{ width: "100%", borderRadius: "10px" }}
            />
            <h3>{meal.strMeal}</h3>
            <details>
              <summary>View Ingredients</summary>
              <ul style={{ textAlign: "left" }}>
                {Array.from({ length: 20 }).map((_, index) => {
                  const ing = meal[`strIngredient${index + 1}`];
                  return ing ? <li key={index}>{ing}</li> : null;
                })}
              </ul>
            </details>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
