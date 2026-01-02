import React from "react";
import "./Navbar.css"

const Navbar = () => {
    return(
        <header className="header">
            <a href="/" className="logo">Al-Kautsar</a>
            <nav className="navbar">
                <a href="/">Home</a>
                <a href="/">About</a>
                <a href="/">Portofolio</a>
                <a href="/">Service</a>
                <a href="/">Contact</a>
            </nav>
        </header>
    )
}

export default Navbar;