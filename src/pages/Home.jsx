import { Link } from "react-router-dom";

function Home() {
  return (
    <div
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1504674900247-0877df9cc836?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        color: "white",
        textShadow: "2px 2px 8px rgba(0,0,0,0.7)",
      }}
    >
      <h1 style={{ fontSize: "48px", marginBottom: "20px" }}>Welcome to Recipe Ideas</h1>
      <p style={{ fontSize: "22px", marginBottom: "30px" }}>
        Discover delicious recipes and cooking inspiration!
      </p>
      <Link to="/recipes">
        <button
          style={{
            backgroundColor: "orange",
            border: "none",
            padding: "15px 30px",
            borderRadius: "8px",
            cursor: "pointer",
            color: "#fff",
            fontSize: "18px",
            boxShadow: "0px 4px 10px rgba(0,0,0,0.3)",
          }}
        >
          Explore Recipes 🍴
        </button>
      </Link>
    </div>
  );
}

export default Home;
