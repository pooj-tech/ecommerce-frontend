import React from 'react';

function Cart({ cartItems }) {
  if (cartItems.length === 0) {
    return <div className="m-4">Cart is empty</div>;
  }

  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="m-4">
      <h3>Shopping Cart</h3>
      <ul className="list-group">
        {cartItems.map(item => (
          <li key={item._id} className="list-group-item d-flex justify-content-between align-items-center">
            {item.name} x {item.quantity} 
            <span>${(item.price * item.quantity).toFixed(2)}</span>
          </li>
        ))}
      </ul>
      <h5 className="mt-3">Total: ${total.toFixed(2)}</h5>
    </div>
  );
}

export default Cart;
