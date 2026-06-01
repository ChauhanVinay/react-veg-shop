import React, { useState } from "react";
import { Container, Row, Col, Card, Form, Button, ListGroup, Badge } from "react-bootstrap";

export default function VegShop() {
  // Form input states
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");

  // List of items in the shop/cart
  const [shopItems, setShopItems] = useState([
    { id: 1, name: "Potato", price: "30", quantity: "50KG" }
  ]);

  // Handle adding an item to the list
  const handleAddItem = (e) => {
    e.preventDefault();

    if (!name || !price || !quantity) {
      alert("Please fill out all fields.");
      return;
    }

    const newItem = {
      id: Date.now(),
      name,
      price,
      quantity: quantity.toLowerCase().includes("kg") ? quantity : `${quantity}KG`
    };

    setShopItems([...shopItems, newItem]);

    // Clear inputs after adding
    setName("");
    setPrice("");
    setQuantity("");
  };

  // Handle deleting an item
  const handleDeleteItem = (id) => {
    setShopItems(shopItems.filter((item) => item.id !== id));
  };

  // Handle buying an item
  const handleBuyItem = (name) => {
    alert(`Buying ${name}!`);
  };

  return (
    <Container className="my-5" style={{ maxWidth: "600px" }}>
      {/* Title */}
      <h1 className="text-center fw-bold text-success mb-4 text-uppercase">Veg Shop</h1>

      {/* Input Form Card */}
      <Card className="shadow-sm p-4 mb-4 bg-light border-0">
        <Form onSubmit={handleAddItem}>
          
          <Form.Group as={Row} className="mb-3 align-items-center">
            <Form.Label column sm={3} className="fw-semibold">Name:</Form.Label>
            <Col sm={9}>
              <Form.Control
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Tomato"
              />
            </Col>
          </Form.Group>

          <Form.Group as={Row} className="mb-3 align-items-center">
            <Form.Label column sm={3} className="fw-semibold">Price:</Form.Label>
            <Col sm={9}>
              <Form.Control
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="e.g., 30"
              />
            </Col>
          </Form.Group>

          <Form.Group as={Row} className="mb-3 align-items-center">
            <Form.Label column sm={3} className="fw-semibold">Quantity:</Form.Label>
            <Col sm={9}>
              <Form.Control
                type="text"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                placeholder="e.g., 5"
              />
            </Col>
          </Form.Group>

          <Button type="submit" variant="success" className="px-4 mt-2">
            ADD TO SHOP
          </Button>
        </Form>
      </Card>

      {/* Display List Card */}
      <Card className="shadow-sm p-4 border-0">
        <Card.Title className="h5 mb-3 text-secondary">Available Inventory</Card.Title>
        
        {shopItems.length === 0 ? (
          <p className="text-muted text-center my-3 fst-italic small">No vegetables available in shop.</p>
        ) : (
          <ListGroup variant="flush" className="mb-3">
            {shopItems.map((item) => (
              <ListGroup.Item 
                key={item.id} 
                className="d-flex justify-content-between align-items-center px-0 py-3"
              >
                <div>
                  <span className="fw-bold text-dark">{item.name}</span>
                  <span className="text-muted mx-2">|</span>
                  <Badge bg="secondary" className="bg-opacity-20 text-secondary-emphasis me-2 p-2">
                    RS: {item.price}
                  </Badge>
                  <Badge bg="info" className="bg-opacity-20 text-info-emphasis p-2">
                    {item.quantity}
                  </Badge>
                </div>
                
                <div className="btn-group">
                  <Button 
                    onClick={() => handleBuyItem(item.name)} 
                    variant="outline-success" 
                    size="sm"
                  >
                    Buy
                  </Button>
                  <Button 
                    onClick={() => handleDeleteItem(item.id)} 
                    variant="outline-danger" 
                    size="sm"
                  >
                    Delete
                  </Button>
                </div>
              </ListGroup.Item>
            ))}
          </ListGroup>
        )}

        {/* Total Section Footer */}
        <div className="d-flex justify-content-between align-items-center pt-2 border-top border-2">
          <span className="fs-5 fw-bold text-dark">Total Items:</span>
          <Badge bg="success" pill className="fs-6 px-3 py-2">
            {shopItems.length}
          </Badge>
        </div>
      </Card>
    </Container>
  );
}