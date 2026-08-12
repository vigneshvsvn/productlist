import { useState, useEffect } from "react";
import "./App.css";

import Navbar from "./components/Navbar";
import SearchBar from "./components/SearchBar";
import FilterSort from "./components/FilterSort";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import getProducts from "./data/products";

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortOrder, setSortOrder] = useState("default");
  const [showCart, setShowCart] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadProducts() {
      setLoading(true);
      setError("");

      try {
        const data = await getProducts();
        setProducts(data);

        if (data.length === 0) {
          setError("Unable to load products. Please try again later.");
        }
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, []);

  const categories = [...new Set(products.map((product) => product.category))];

  const filteredProducts = [...products]
    .filter((product) =>
      product.name.toLowerCase().includes(searchText.toLowerCase())
    )
    .filter((product) =>
      selectedCategory === "all" ? true : product.category === selectedCategory
    )
    .sort((firstProduct, secondProduct) => {
      switch (sortOrder) {
        case "price-low":
          return firstProduct.price - secondProduct.price;
        case "price-high":
          return secondProduct.price - firstProduct.price;
        case "name-az":
          return firstProduct.name.localeCompare(secondProduct.name);
        case "name-za":
          return secondProduct.name.localeCompare(firstProduct.name);
        default:
          return 0;
      }
    });

  const handleAddToCart = (product) => {
    setCart((currentCart) => {
      const alreadyExists = currentCart.some((item) => item.id === product.id);

      if (alreadyExists) {
        return currentCart;
      }

      return [...currentCart, product];
    });
  };

  const handleRemoveFromCart = (productId) => {
    setCart((currentCart) =>
      currentCart.filter((product) => product.id !== productId)
    );
  };

  const handleReset = () => {
    setSearchText("");
    setSelectedCategory("all");
    setSortOrder("default");
  };

  return (
    <>
      <Navbar cartCount={cart.length} onCartClick={() => setShowCart(true)} />

      <main className="app-container">
        <section className="store-header">
          <h2>Find your next favorite product</h2>
          <p>
            Browse quality picks from Priya Stores with search, filters,
            sorting, and a simple cart.
          </p>
        </section>

        <section className="controls">
          <SearchBar searchText={searchText} setSearchText={setSearchText} />

          <FilterSort
            categories={categories}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            sortOrder={sortOrder}
            setSortOrder={setSortOrder}
            onReset={handleReset}
          />
        </section>

        {loading ? (
          <p className="status-message">Loading products...</p>
        ) : error && products.length === 0 ? (
          <p className="status-message error-message">{error}</p>
        ) : (
          <ProductList
            products={filteredProducts}
            onAddToCart={handleAddToCart}
          />
        )}
      </main>

      {showCart && (
        <Cart
          cart={cart}
          onRemoveFromCart={handleRemoveFromCart}
          onClose={() => setShowCart(false)}
        />
      )}
    </>
  );
}

export default App;
