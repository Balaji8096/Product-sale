import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import Home from "./Home";
import VegItems from "./VegItems";
import Milk from "./Milk";
import Cart from "./Cart";
import Orders from "./Orders";
import AboutUs from "./AboutUs";
import "./App.css";
import { useDispatch, useSelector } from "react-redux";
import store, { logout } from "./store";
import { Provider } from "react-redux";
import 'bootstrap/dist/css/bootstrap.min.css';
import { Container, Navbar, Nav, Button } from 'react-bootstrap';
import LoginPage from "./LoginPage";
import NonVeg from "./NonVeg";
import ContactUs from "./ContactUs";

function App() {
  const cart = useSelector(state => state.cart || []);
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const isAuthenticated = useSelector(state => state.auth?.isAuthenticated);
  const user = useSelector(state => state.auth?.user);

  const dispatch = useDispatch();

  return (
    <BrowserRouter>
      <Navbar className="bg-dark w-100 fixed-top " expand="lg" variant="dark" style={{ zIndex: 1000 }} >
        <Container>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav" className="justify-content-between">
            {/* Left Section - Navigation Links */}
            <Nav className="gap-3 d-flex align-items-center">
              <Nav.Link as={Link} to="/Home" className="text-warning"><i className="fa-solid fa-house"></i> Home</Nav.Link>
              <Nav.Link as={Link} to="/Veg" className="text-warning"><i className="fa-solid fa-carrot"></i> Veg Items</Nav.Link>
              <Nav.Link as={Link} to="/nonVeg" className="text-warning"><i className="fa-solid fa-drumstick-bite"></i> Non-Veg</Nav.Link>
              <Nav.Link as={Link} to="/milk" className="text-warning"><i className="fa-solid fa-cow"></i> Milk</Nav.Link>
              <Nav.Link as={Link} to="/cart" className="text-warning d-flex align-items-center">
                <i className="fa-solid fa-cart-shopping"></i> Cart <span className="badge bg-secondary ms-1">{totalItems}</span>
              </Nav.Link>
              <Nav.Link as={Link} to="/orders" className="text-warning"><i className="fa-solid fa-bars"></i> Orders</Nav.Link>
              <Nav.Link as={Link} to="/aboutUs" className="text-warning"><i className="fa-solid fa-address-card"></i> About Us</Nav.Link>
              <Nav.Link as={Link} to="/contactUs" className="text-warning"><i className="fa-regular fa-address-book"></i> Contact Us</Nav.Link>
            </Nav>

            {/* Right Section - Auth/Login */}
            <Nav className="d-flex align-items-center">
              {isAuthenticated ? (
                <>
                  <span style={{ color: 'yellow', marginRight: '10px' }}>Welcome, {user}!</span>
                  <Button variant="outline-light" style={{backgroundColor:'green'}} onClick={() => dispatch(logout())}>Logout</Button>
                </>
              ) : (
                <Nav.Link as={Link} to="/login" className="text-warning ms-3 btn btn-primary">Signup</Nav.Link>
              )}
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <Container fluid className="vh-100">
        <Routes>
          <Route path="/Home" element={<Home />} />
          <Route path="/" element={<Home />} />
          <Route path="/Veg" element={<VegItems />} />
          <Route path="/nonVeg" element={<NonVeg />} />
          <Route path="/milk" element={<Milk />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/aboutUs" element={<AboutUs />} />
          <Route path="/contactUs" element={<ContactUs />} />
          <Route path="/login" element={<LoginPage />} />
        </Routes>
      </Container>
    </BrowserRouter>
  );
}

// Wrap App with Provider at the root level
export default function Root() {
  return (
    <Provider store={store}>
      <App />
    </Provider>
  );
}
