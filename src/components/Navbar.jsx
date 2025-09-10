import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={styles.nav}>
      <ul style={styles.ul}>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/recipes">Recipes</Link></li>
        <li><Link to="/ingredients">Ingredients</Link></li>
      </ul>
    </nav>
  );
}

const styles = {
  nav: { backgroundColor: "#ffcc80", padding: "10px" },
  ul: { listStyle: "none", display: "flex", gap: "20px", margin: 0, padding: 0 },
};

export default Navbar;
