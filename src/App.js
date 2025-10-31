import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Navbar from 'react-bootstrap/Navbar';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';

function App() {
  return (
    <>
      <div className="App">
        {/* Navbar */}
        <Navbar bg="dark" variant="dark" expand="lg">
          <Container>
            <Navbar.Brand href="#home">My React App</Navbar.Brand>
            <Nav className="me-auto">
              <Nav.Link href="#home">Home</Nav.Link>
              <Nav.Link href="#features">Features</Nav.Link>
              <Nav.Link href="#contact">Contact</Nav.Link>
            </Nav>
          </Container>
        </Navbar>

        {/* Heading */}
        <h1 className="mt-4">Welcome to My React-Bootstrap App</h1>

        {/* 3 Cards */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '20px',
            marginTop: '30px',
          }}
        >
          <Card style={{ width: '18rem' }}>
            <Card.Body>
              <Card.Title>Card One</Card.Title>
              <Card.Text>This is the first card.</Card.Text>
              <Button variant="primary">Learn More</Button>
            </Card.Body>
          </Card>

          <Card style={{ width: '18rem' }}>
            <Card.Body>
              <Card.Title>Card Two</Card.Title>
              <Card.Text>This is the second card.</Card.Text>
              <Button variant="success">Read More</Button>
            </Card.Body>
          </Card>

          <Card style={{ width: '18rem' }}>
            <Card.Body>
              <Card.Title>Card Three</Card.Title>
              <Card.Text>This is the third card.</Card.Text>
              <Button variant="warning">Explore</Button>
            </Card.Body>
          </Card>
        </div>
      </div>
    </>
  );
}
export default App;