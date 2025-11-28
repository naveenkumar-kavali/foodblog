import { Navbar, Nav, Container, Button } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { jwtDecode } from "jwt-decode"; // ✅ FIXED
import { useEffect, useState } from "react";

export default function Navigation() {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const [username, setUsername] = useState('');

  useEffect(() => {
    if (token) {
      try {
        const decoded = jwtDecode(token);
        console.log("Decoded token:", decoded);
        setUsername(decoded.username || decoded.name || "User");
      } catch (error) {
        console.error("Invalid token", error);
      }
    }
  }, [token]);

  const logout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <Navbar bg="dark" variant="dark" expand="lg">
      <Container>
        <Navbar.Brand as={Link} to="/">🍔 Food Blog</Navbar.Brand>
        <Navbar.Toggle />
        <Navbar.Collapse>
          <Nav className="ms-auto align-items-center">
            <Nav.Link as={Link} to="/">Home</Nav.Link>
            {token && <Nav.Link as={Link} to="/create">Create</Nav.Link>}
            {token && <Nav.Link as={Link} to="/my-recipes">My Recipes</Nav.Link>}

            {!token ? (
              <>
                <Nav.Link as={Link} to="/login">Login</Nav.Link>
                <Nav.Link as={Link} to="/register">Register</Nav.Link>
              </>
            ) : (
              <>
                <span className="text-light me-3">
                  👋 Hello, <strong>{username}</strong>
                </span>
                <Button variant="outline-light" size="sm" onClick={logout}>
                  Logout
                </Button>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
