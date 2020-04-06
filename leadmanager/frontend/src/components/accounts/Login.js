import React, { useState } from 'react';
import { Link, Redirect } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Button, Card, CardTitle, Col, Container, Form, Input, Row } from 'reactstrap';
import { login } from '../../actions/auth';

function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
  const dispatch = useDispatch();

  const onSubmit = (e) => {
    e.preventDefault();
    dispatch(login(username, password));
  };

  document.documentElement.classList.remove('nav-open');
  React.useEffect(() => {
    document.body.classList.add('login-page');
    document.body.classList.add('full-screen');
    window.scrollTo(0, 0);
    document.body.scrollTop = 0;
    return function cleanup() {
      document.body.classList.remove('login-page');
      document.body.classList.remove('full-screen');
    };
  });

  if (isAuthenticated) {
    return <Redirect to="/" />;
  }

  return (
    <>
      <div className="wrapper">
        <div
          className="page-header"
          style={{
            backgroundImage: 'url(' + require('../../assets/img/sections/bruno-abatti.jpg') + ')',
          }}
        >
          <div className="filter" />
          <Container>
            <Row>
              <Col className="ml-auto mr-auto" lg="4" md="6" sm="6">
                <Card className="card-register">
                  <CardTitle tag="h3">Welcome</CardTitle>
                  <Form className="register-form" onSubmit={onSubmit}>
                    <label>Username</label>
                    <Input
                      type="text"
                      className="no-border"
                      name="username"
                      onChange={(e) => setUsername(e.target.value)}
                      value={username}
                    />
                    <label>Password</label>
                    <Input
                      type="password"
                      className="no-border"
                      name="password"
                      onChange={(e) => setPassword(e.target.value)}
                      value={password}
                    />
                    <Button block className="btn-round" color="danger">
                      login
                    </Button>
                  </Form>
                  <div className="forgot">
                    <Link to="/register">
                      <Button
                        className="btn-link"
                        color="danger"
                        onClick={(e) => e.preventDefault()}
                      >
                        Forgot password?
                      </Button>
                    </Link>
                  </div>
                  <p className="ml-auto mr-auto">
                    Don't have an account? <Link to="/register">Register</Link>
                  </p>
                </Card>
              </Col>
            </Row>
            <div className="demo-footer text-center">
              <h6>© {new Date().getFullYear()} - Calisthenics For A Year</h6>
            </div>
          </Container>
        </div>
      </div>
    </>
  );
}

export default Login;
