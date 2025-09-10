import React from 'react';

function Header() {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light mb-4">
      <div className="container">
        <a className="navbar-brand" href="/">My E-Commerce</a>
        <div>
          <ul className="navbar-nav">
            <li className="nav-item"><a className="nav-link" href="/">Home</a></li>
            <li className="nav-item"><a className="nav-link" href="#cart">Cart</a></li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Header;
