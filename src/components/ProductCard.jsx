import "../styles/ProductCard.css";

const ProductCard = ({ product, onAddToCart }) => {
  return (
    <div className="product-card">

      <img
        src={product.image}
        alt={product.name}
        className="product-image"
      />

      <div className="product-content">

        <h3>{product.name}</h3>

        <p className="category">
          {product.category}
        </p>

        <p className="description">
          {product.description}
        </p>

        <h2 className="price">
          ${product.price.toFixed(2)}
        </h2>

        <button type="button" onClick={() => onAddToCart(product)}>
          Add To Cart
        </button>

      </div>

    </div>
  );
};

export default ProductCard;
