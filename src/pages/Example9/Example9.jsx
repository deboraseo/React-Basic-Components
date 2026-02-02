import React from "react";
import "./Example9.css";

// EXERCÍCIO 9: CARRINHO DE COMPRAS

const Example9 = () => {
  const [cart, setCart] = React.useState([]);

  const products = [
    { id: 1, name: "Notebook Dell", price: 3500, image: "💻" },
    { id: 2, name: "Mouse Logitech", price: 150, image: "🖱️" },
    { id: 3, name: "Teclado Mecânico", price: 450, image: "⌨️" },
    { id: 4, name: 'Monitor LG 24"', price: 800, image: "🖥️" },
    { id: 5, name: "Headset Gamer", price: 300, image: "🎧" },
    { id: 6, name: "Webcam HD", price: 250, image: "📷" },
  ];

  const addToCart = (product) => {
    const existingItem = cart.find((item) => item.id === product.id);

    if (existingItem) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        ),
      );
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const removeFromCart = (productId) => {
    setCart(cart.filter((item) => item.id !== productId));
  };

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity === 0) {
      removeFromCart(productId);
    } else {
      setCart(
        cart.map((item) =>
          item.id === productId ? { ...item, quantity: newQuantity } : item,
        ),
      );
    }
  };

  const getTotalItems = () => {
    return cart.reduce((sum, item) => sum + item.quantity, 0);
  };

  const getTotalPrice = () => {
    return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  };

  const clearCart = () => {
    setCart([]);
  };

  return (
    <div className="shop-container">
      <header className="shop-header">
        <h1>🛒 Loja Virtual</h1>
        <div className="cart-badge">
          Carrinho: {getTotalItems()} {getTotalItems() === 1 ? "item" : "itens"}
        </div>
      </header>

      <div className="shop-content">
        <div className="products-section">
          <h2>Produtos Disponíveis</h2>
          <div className="products-grid">
            {products.map((product) => (
              <div key={product.id} className="product-card">
                <div className="product-image">{product.image}</div>
                <h3>{product.name}</h3>
                <p className="product-price">R$ {product.price.toFixed(2)}</p>
                <button
                  onClick={() => addToCart(product)}
                  className="btn-add-cart"
                >
                  Adicionar ao Carrinho
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="cart-section">
          <h2>Carrinho de Compras</h2>

          {cart.length === 0 ? (
            <div className="empty-cart">
              <p>🛒</p>
              <p>Seu carrinho está vazio</p>
            </div>
          ) : (
            <>
              <div className="cart-items">
                {cart.map((item) => (
                  <div key={item.id} className="cart-item">
                    <div className="cart-item-image">{item.image}</div>
                    <div className="cart-item-info">
                      <h4>{item.name}</h4>
                      <p>R$ {item.price.toFixed(2)}</p>
                    </div>
                    <div className="cart-item-controls">
                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity - 1)
                        }
                        className="btn-quantity"
                      >
                        −
                      </button>
                      <span className="quantity">{item.quantity}</span>
                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity + 1)
                        }
                        className="btn-quantity"
                      >
                        +
                      </button>
                    </div>
                    <div className="cart-item-total">
                      R$ {(item.price * item.quantity).toFixed(2)}
                    </div>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="btn-remove"
                    >
                      🗑️
                    </button>
                  </div>
                ))}
              </div>

              <div className="cart-summary">
                <div className="summary-row">
                  <span>Subtotal:</span>
                  <span>R$ {getTotalPrice().toFixed(2)}</span>
                </div>
                <div className="summary-row">
                  <span>Frete:</span>
                  <span>R$ 50.00</span>
                </div>
                <div className="summary-row total">
                  <span>Total:</span>
                  <span>R$ {(getTotalPrice() + 50).toFixed(2)}</span>
                </div>
                <button className="btn-checkout">Finalizar Compra</button>
                <button onClick={clearCart} className="btn-clear">
                  Limpar Carrinho
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Example9;
