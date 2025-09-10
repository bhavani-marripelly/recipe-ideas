import { Link } from "react-router-dom";

function RecipeCard({ recipe }) {
  return (
    <div style={{
      border: "1px solid #ccc",
      borderRadius: "10px",
      padding: "15px",
      width: "250px",
      textAlign: "center",
      backgroundColor: "#fff",
      boxShadow: "0px 2px 8px rgba(0,0,0,0.1)"
    }}>
      <img
        src={recipe.image}
        alt={recipe.title}
        style={{ width: "100%", height: "150px", objectFit: "cover", borderRadius: "8px" }}
      />
      <h3>{recipe.title}</h3>
      <p>{recipe.description}</p>
      <Link to={`/recipe/${recipe.id}`}>
        <button style={{
          marginTop: "10px",
          backgroundColor: "orange",
          border: "none",
          padding: "10px",
          borderRadius: "5px",
          cursor: "pointer",
          color: "#fff"
        }}>
          View Details
        </button>
      </Link>
    </div>
  );
}

export default RecipeCard;
