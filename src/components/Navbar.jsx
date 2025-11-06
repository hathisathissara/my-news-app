// src/components/Navbar.jsx
import React from 'react';
import './Navbar.css';

const Navbar = ({ setCategory }) => {
    return (
        <nav className="navbar">
            <div className="navbar-brand">NewsApp</div>
            <ul className="navbar-nav">
                <li className="nav-item" onClick={() => setCategory("general")}>General</li>
                <li className="nav-item" onClick={() => setCategory("technology")}>Technology</li>
                <li className="nav-item" onClick={() => setCategory("business")}>Business</li>
                <li className="nav-item" onClick={() => setCategory("health")}>Health</li>
                <li className="nav-item" onClick={() => setCategory("science")}>Science</li>
                <li className="nav-item" onClick={() => setCategory("sports")}>Sports</li>
                <li className="nav-item" onClick={() => setCategory("entertainment")}>Entertainment</li>
            </ul>
        </nav>
    );
};

export default Navbar;