import React, { useState } from 'react';
import Header from './components/Header';
import ProductList from './components/ProductList';
import Cart from './components/Cart';
import Footer from './components/Footer';

function App() {
  const [cartItems, setCartItems] = useState([]);

  function handleAddToCart(product) {
    setCartItems(prevItems => {
      const exist = prevItems.find(item => item._id === product._id);
      if (exist) {
        return prevItems.map(item =>
          item._id === product._id ? {...item, quantity: item.quantity + 1} : item
        );
      } else {
        return [...prevItems, {...product, quantity: 1}];
      }
    });
  }

  return (
    <>
      <Header />
      <div className="container">
        <ProductList onAddToCart={handleAddToCart} />
        <Cart cartItems={cartItems} />
      </div>
      <Footer />
    </>
  );
}

export default App;
