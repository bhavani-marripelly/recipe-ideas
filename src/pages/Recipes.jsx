import RecipeCard from "../components/RecipeCard";

const recipes = [
  {
    id: 1,
    title: "Spaghetti Bolognese",
    description: "Classic Italian pasta with rich sauce.",
    details: "Cook pasta, make the bolognese sauce with tomatoes and beef, then mix.",
    image: "https://www.themealdb.com/images/media/meals/sutysw1468247559.jpg",
  },
  {
    id: 2,
    title: "Vegetable Curry",
    description: "A flavorful and spicy curry.",
    details: "Cook mixed vegetables with curry spices and coconut milk.",
    image: "https://www.indianhealthyrecipes.com/wp-content/uploads/2021/05/vegetable-curry-recipe.jpg",
  },
  {
    id: 3,
    title: "Fried Rice",
    description: "Quick stir-fried rice with veggies.",
    details: "Use leftover rice, fry with garlic, soy sauce, and vegetables.",
    image: "https://www.indianhealthyrecipes.com/wp-content/uploads/2021/07/veg-fried-rice.jpg",
  },
  {
    id: 4,
    title: "Fruit Salad",
    description: "A refreshing mix of seasonal fruits.",
    details: "Chop apples, bananas, and oranges. Add honey and lemon juice.",
    image: "https://www.indianhealthyrecipes.com/wp-content/uploads/2021/04/fruit-salad.jpg",
  },
];

function Recipes() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Recipes</h1>
      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
        {recipes.map((recipe) => (
          <RecipeCard key={recipe.id} recipe={recipe} />
        ))}
      </div>
    </div>
  );
}

export default Recipes;
