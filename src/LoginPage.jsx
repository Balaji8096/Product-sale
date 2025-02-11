import { useRef } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { login } from "./store";
import "bootstrap/dist/css/bootstrap.min.css";
import { Container, Form, Button, Card, Row, Col } from "react-bootstrap";

function LoginPage() {
  let username = useRef(null);
  let password = useRef(null);
  let dispatch = useDispatch();
  let navigate = useNavigate();

  let loginCheck = () => {
    if (username.current.value === "Shekhar" && password.current.value === "Shekhar@123") {
      dispatch(login(username.current.value));
      navigate("/Home");
    } else {
      alert("Your credentials are wrong. Please check again.");
    }
  };

  return (
    <Container className="d-flex justify-content-center align-items-center vh-100">
      <Card className="shadow-lg p-4" style={{ width: "350px", borderRadius: "10px" }}>
        <Card.Body>
          <h2 className="text-center mb-3">Login User</h2>
          <hr />
          <Form>
            <Form.Group className="mb-3">
              <Form.Label className="fw-bold">User Name:</Form.Label>
              <Form.Control type="text" ref={username} placeholder="Enter username" />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label className="fw-bold">Password:</Form.Label>
              <Form.Control type="password" ref={password} placeholder="Enter password" />
            </Form.Group>

            <Button variant="primary" onClick={loginCheck} className="w-100">
              Login
            </Button>
          </Form>
        </Card.Body>
      </Card>
    </Container>
  );
}

export default LoginPage;
