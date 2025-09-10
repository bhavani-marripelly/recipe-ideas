import { useParams, useNavigate } from "react-router-dom";

const recipes = {
  1: {
    title: "Spaghetti Bolognese",
    details: "Cook pasta, make the bolognese sauce with tomatoes and beef, then mix.",
    image: "https://www.themealdb.com/images/media/meals/sutysw1468247559.jpg",
  },
  2: {
    title: "Vegetable Curry",
    details: "Cook mixed vegetables with curry spices and coconut milk.",
    image: "https://www.indianhealthyrecipes.com/wp-content/uploads/2021/05/vegetable-curry-recipe.jpg",
  },
  3: {
    title: "Fried Rice",
    details: "Use leftover rice, fry with garlic, soy sauce, and vegetables.",
    image: "https://www.indianhealthyrecipes.com/wp-content/uploads/2021/07/veg-fried-rice.jpg",
  },
  4: {
    title: "Fruit Salad",
    details: "Chop apples, bananas, and oranges. Add honey and lemon juice.",
    image: "https://www.indianhealthyrecipes.com/wp-content/uploads/2021/04/fruit-salad.jpg",
  },
};

function RecipeDetail() {
  const { id } = useParams();
  const recipe = recipes[id];
  const navigate = useNavigate();

  if (!recipe) return <h2>Recipe not found</h2>;

  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h1>{recipe.title}</h1>
      <img
        src={recipe.image}
        alt={recipe.title}
        style={{ width: "400px", borderRadius: "10px", marginBottom: "20px" }}
      />
      <p style={{ fontSize: "18px" }}>{recipe.details}</p>

      <button
        onClick={() => navigate(-1)}
        style={{
          marginTop: "20px",
          backgroundColor: "gray",
          border: "none",
          padding: "10px 20px",
          borderRadius: "5px",
          cursor: "pointer",
          color: "#fff"
        }}
      >
        ⬅ Back
      </button>
    </div>
  );
}

export default RecipeDetail;
