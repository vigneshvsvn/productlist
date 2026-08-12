import "../styles/Cart.css";

const Cart = ({ cart, onRemoveFromCart, onClose }) => {
  const total = cart.reduce((sum, product) => sum + product.price, 0);

  return (
    <div className="cart-overlay" onClick={onClose}>
      <aside className="cart-drawer" onClick={(event) => event.stopPropagation()}>
        <div className="cart-header">
          <h2>Your Cart</h2>
          <button type="button" className="close-cart" onClick={onClose}>
            Close
          </button>
        </div>

        {cart.length === 0 ? (
          <p className="empty-cart">Your cart is empty.</p>
        ) : (
          <>
            <div className="cart-items">
              {cart.map((product) => (
                <div className="cart-item" key={product.id}>
                  <img src={product.image} alt={product.name} />

                  <div>
                    <h3>{product.name}</h3>
                    <p>${product.price.toFixed(2)}</p>
                    <button
                      type="button"
                      onClick={() => onRemoveFromCart(product.id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="cart-total">Total: ${total.toFixed(2)}</div>
          </>
        )}
      </aside>
    </div>
  );
};

export default Cart;
