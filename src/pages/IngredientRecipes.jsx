import { Link } from "react-router-dom";

const ingredientRecipes = [
  {
    id: "3",
    title: "Tomato & Garlic Fried Rice",
    description: "Quick fried rice with fresh tomatoes and garlic.",
  },
  {
    id: "4",
    title: "Fresh Fruit Salad",
    description: "A healthy mix of seasonal fruits.",
  },
  {
    id: "5",
    title: "Garlic Butter Toast",
    description: "Crispy toast with rich garlic butter.",
  },
];

function IngredientRecipes() {
  return (
    <div style={styles.container}>
      <h1>Recipes from Your Ingredients</h1>
      <ul>
        {ingredientRecipes.map((recipe) => (
          <li key={recipe.id} style={styles.recipeItem}>
            <Link to={`/recipe/${recipe.id}`} style={styles.link}>
              <h2>{recipe.title}</h2>
              <p>{recipe.description}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

const styles = {
  container: { padding: "20px", backgroundColor: "rgba(255,255,255,0.8)", borderRadius: "10px" },
  recipeItem: { marginBottom: "15px", listStyle: "none" },
  link: { color: "#f57c00", fontWeight: "bold" },
};

export default IngredientRecipes;
