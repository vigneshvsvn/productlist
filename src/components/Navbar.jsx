import "../styles/Navbar.css";

const Navbar = ({ cartCount, onCartClick }) => {
  return (
    <nav className="navbar">
      <h1>Priya Stores</h1>

      <button className="cart-button" type="button" onClick={onCartClick}>
        Cart ({cartCount})
      </button>
    </nav>
  );
};

export default Navbar;
