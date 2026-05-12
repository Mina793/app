import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/navbar.css'; // Ajoutez cette ligne


const Navbar = ({ user, onLogout }) => {
  return (
    <nav className="navbar">
      <div className="navbar-brand">Todo App</div>
      <div className="navbar-links">
        {user ? (
          <>
            <Link to="/">Home</Link>
            <Link to="/profile">Profile</Link>
            <Link to="/auth">Logout</Link>
          </>
        ) : (
          <Link to="/auth"></Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;