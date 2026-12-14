import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { removeItem, updateQuantity } from './CartSlice';
import { Navbar } from './ProductList';

const CartItem = ({ onNavigate }) => {
  const cart = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();
  const [showCheckoutMessage, setShowCheckoutMessage] = useState(false);

  // Total number of plants in the cart
  const calculateTotalQuantity = () => cart.reduce((total, item) => total + item.quantity, 0);

  // Total cost of all items in the cart
  const calculateTotalAmount = () => cart.reduce((total, item) => total + item.cost * item.quantity, 0);

  // Subtotal for a single plant type
  const calculateTotalCost = (item) => item.cost * item.quantity;

  const handleIncrement = (item) => {
    dispatch(updateQuantity({ name: item.name, quantity: item.quantity + 1 }));
  };

  const handleDecrement = (item) => {
    if (item.quantity > 1) {
      dispatch(updateQuantity({ name: item.name, quantity: item.quantity - 1 }));
    } else {
      dispatch(removeItem(item.name));
    }
  };

  const handleRemove = (item) => {
    dispatch(removeItem(item.name));
  };

  const handleContinueShopping = () => {
    onNavigate('plants');
  };

  const handleCheckoutShopping = () => {
    setShowCheckoutMessage(true);
  };

  return (
    <div>
      <Navbar onNavigate={onNavigate} />
      <div className="cart-page">
        <div className="cart-summary">
          <h2>Total plants in cart: {calculateTotalQuantity()}</h2>
          <h2>Total Cart Amount: ${calculateTotalAmount()}</h2>
        </div>

        {cart.length === 0 && <p>Your cart is empty. Pick some plants to get started!</p>}

        {cart.map((item) => (
          <div className="cart-item" key={item.name}>
            <img className="cart-item-image" src={item.image} alt={item.name} />
            <div className="cart-item-details">
              <h3 className="cart-item-name">{item.name}</h3>
              <p className="cart-item-cost">Unit price: ${item.cost}</p>
              <div className="quantity-controls">
                <button onClick={() => handleDecrement(item)} aria-label="Decrease quantity">-</button>
                <span className="cart-item-quantity">{item.quantity}</span>
                <button onClick={() => handleIncrement(item)} aria-label="Increase quantity">+</button>
              </div>
              <p className="cart-item-total">Total: ${calculateTotalCost(item)}</p>
            </div>
            <button className="delete-button" onClick={() => handleRemove(item)}>
              Delete
            </button>
          </div>
        ))}

        <div className="cart-actions">
          <button className="continue-button" onClick={handleContinueShopping}>
            Continue Shopping
          </button>
          <button className="checkout-button" onClick={handleCheckoutShopping}>
            Checkout
          </button>
        </div>
        {showCheckoutMessage && <p className="checkout-message">Coming Soon</p>}
      </div>
    </div>
  );
};

export default CartItem;
