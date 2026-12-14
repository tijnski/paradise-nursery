import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';

// Creates a plant thumbnail (inline SVG data URI) so the app has no external image dependencies
const plantImage = (emoji, background) =>
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="240" height="200" viewBox="0 0 240 200">' +
      '<rect width="240" height="200" fill="' + background + '"/>' +
      '<text x="120" y="130" font-size="96" text-anchor="middle">' + emoji + '</text>' +
      '</svg>'
  );

export const plantsArray = [
  {
    category: 'Air Purifying Plants',
    plants: [
      { name: 'Snake Plant', image: plantImage('🌿', '#d8f0d2'), cost: 15 },
      { name: 'Spider Plant', image: plantImage('🌱', '#e3f4d0'), cost: 12 },
      { name: 'Peace Lily', image: plantImage('🌸', '#f6e4ef'), cost: 18 },
      { name: 'Boston Fern', image: plantImage('🍃', '#cfeedd'), cost: 20 },
      { name: 'Rubber Plant', image: plantImage('🌳', '#d4ead0'), cost: 22 },
      { name: 'ZZ Plant', image: plantImage('🪴', '#e8efd2'), cost: 25 },
    ],
  },
  {
    category: 'Aromatic Fragrant Plants',
    plants: [
      { name: 'Lavender', image: plantImage('💜', '#e6dcf5'), cost: 20 },
      { name: 'Jasmine', image: plantImage('🌼', '#fdf3c9'), cost: 18 },
      { name: 'Rosemary', image: plantImage('🌲', '#d3e8d6'), cost: 15 },
      { name: 'Mint', image: plantImage('🌾', '#dff2d8'), cost: 10 },
      { name: 'Lemon Balm', image: plantImage('🍋', '#fbf6c4'), cost: 12 },
      { name: 'Basil', image: plantImage('🥬', '#d6efcf'), cost: 9 },
    ],
  },
  {
    category: 'Low Maintenance Succulents',
    plants: [
      { name: 'Aloe Vera', image: plantImage('🪴', '#d9efe0'), cost: 14 },
      { name: 'Jade Plant', image: plantImage('🌿', '#cdebd6'), cost: 16 },
      { name: 'Echeveria', image: plantImage('🌹', '#f5dfe3'), cost: 11 },
      { name: 'Cactus', image: plantImage('🌵', '#e2efc9'), cost: 13 },
      { name: 'Haworthia', image: plantImage('🌱', '#d8ecd0'), cost: 12 },
      { name: 'String of Pearls', image: plantImage('🍀', '#d2efd6'), cost: 17 },
    ],
  },
];

export const Navbar = ({ onNavigate }) => {
  const items = useSelector((state) => state.cart.items);
  const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0);

  const go = (page) => (e) => {
    e.preventDefault();
    onNavigate(page);
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand" onClick={() => onNavigate('home')}>
        Paradise Nursery
      </div>
      <div className="navbar-links">
        <a href="#home" onClick={go('home')}>Home</a>
        <a href="#plants" onClick={go('plants')}>Plants</a>
        <a href="#cart" onClick={go('cart')}>Cart</a>
        <span className="cart-icon" onClick={() => onNavigate('cart')} aria-label="Shopping cart">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="9" cy="20" r="1.5" />
            <circle cx="18" cy="20" r="1.5" />
            <path d="M2 3h3l2.7 12.4a1 1 0 0 0 1 .8h8.9a1 1 0 0 0 1-.8L20 7H6" />
          </svg>
          <span className="cart-count">{totalQuantity}</span>
        </span>
      </div>
    </nav>
  );
};

const ProductList = ({ onNavigate }) => {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const isInCart = (name) => cartItems.some((item) => item.name === name);

  const handleAddToCart = (plant) => {
    dispatch(addItem({ name: plant.name, image: plant.image, cost: plant.cost }));
  };

  return (
    <div>
      <Navbar onNavigate={onNavigate} />
      <div className="product-page">
        {plantsArray.map((group) => (
          <section key={group.category}>
            <h2 className="category-title">{group.category}</h2>
            <div className="product-grid">
              {group.plants.map((plant) => (
                <div className="product-card" key={plant.name}>
                  <img className="product-image" src={plant.image} alt={plant.name} />
                  <h3 className="product-name">{plant.name}</h3>
                  <p className="product-price">${plant.cost}</p>
                  <button
                    className="add-to-cart-button"
                    onClick={() => handleAddToCart(plant)}
                    disabled={isInCart(plant.name)}
                  >
                    {isInCart(plant.name) ? 'Added to Cart' : 'Add to Cart'}
                  </button>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
};

export default ProductList;
