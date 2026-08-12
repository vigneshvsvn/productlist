import ProductCard from "./ProductCard";
import "../styles/ProductList.css";

const ProductList = ({ products, onAddToCart }) => {
  if (products.length === 0) {
    return (
      <div className="empty-products">
        <h3>No products found.</h3>
        <p>Try changing your search or filter.</p>
      </div>
    );
  }

  return (
    <div className="product-list">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onAddToCart={onAddToCart}
        />
      ))}
    </div>
  );
};

export default ProductList;
