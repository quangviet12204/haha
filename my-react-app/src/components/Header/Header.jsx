import "./Header.css";
import React from "react";
import { NavLink, Link } from "react-router-dom";
import Navbar from "react-bootstrap/Navbar";
import Nav from "react-bootstrap/Nav";
import Container from "react-bootstrap/Container";
import "bootstrap/dist/css/bootstrap.min.css";
import { FaUser, FaSignInAlt } from "react-icons/fa";


function Header() {
  return (
    <Navbar expand="lg" bg="dark" variant="dark" fixed="top">
      <Container>
        <Navbar.Brand className="fw-bold">
          <Link to="/" className="nav-link-custom align-items-center d-flex">
            <img
              src="/iphone-17.jpeg"
              alt="My Store Logo"
              className="logo-img me-2"
            />
            My Store
          </Link>
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <NavLink to="/home" className="nav-link nav-link-custom fw-bold mx-2">
              Home
            </NavLink>

            <NavLink to="/product" className="nav-link nav-link-custom fw-bold mx-2">
              Products
            </NavLink>

            <NavLink to="/aboutme" className="nav-link nav-link-custom fw-bold mx-2">
              About Me
            </NavLink>

            <NavLink to="/login" className="nav-link nav-link-custom fw-bold mx-2">
              <FaUser className="me-1" />
            </NavLink>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Header;
