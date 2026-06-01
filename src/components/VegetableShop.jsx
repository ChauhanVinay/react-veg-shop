import React, { useState } from "react";
import "./VegatableShop.css"; // Importing the style sheet explicitly

export default function VegetableShop() {
  // Form input states
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");

  // List of items in the shop/cart
  const [shopItems, setShopItems] = useState([
    { id: 1, name: "Potato", price: "30", quantity: 50, unit: "KG" }
  ]);

  // Handle adding an item to the list
  const handleAddItem = (e) => {
    e.preventDefault();

    if (!name || !price || !quantity) {
      alert("Please fill out all fields.");
      return;
    }

    const numericQuantity = parseFloat(quantity);
    const unitMatch = quantity.match(/[a-zA-Z]+/);
    const unit = unitMatch ? unitMatch[0].toUpperCase() : "KG";

    if (isNaN(numericQuantity) || numericQuantity <= 0) {
      alert("Please enter a valid quantity amount.");
      return;
    }

    const newItem = {
      id: Date.now(),
      name,
      price: parseFloat(price),
      quantity: numericQuantity,
      unit: unit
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

  // Handle buying an item (Deduct quantity)
  const handleBuyItem = (id) => {
    const buyAmountInput = prompt("Enter quantity to buy:", "1");
    if (buyAmountInput === null) return;

    const buyAmount = parseFloat(buyAmountInput);
    if (isNaN(buyAmount) || buyAmount <= 0) {
      alert("Please enter a valid amount to buy.");
      return;
    }

    setShopItems((prevItems) => {
      return prevItems
        .map((item) => {
          if (item.id === id) {
            if (buyAmount > item.quantity) {
              alert(`Not enough stock! Only ${item.quantity}${item.unit} available.`);
              return item;
            }
            return { ...item, quantity: item.quantity - buyAmount };
          }
          return item;
        })
        .filter((item) => item.quantity > 0);
    });
  };

  return (
    <div className="shop-container">
      <h1 className="shop-heading">Veg Shop</h1>

      {/* Input Form Section */}
      <form onSubmit={handleAddItem} className="shop-form">
        <div className="input-group">
          <label className="input-label">Name:</label>
          <input
            type="text"
            className="shop-input"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g., Tomato"
          />
        </div>

        <div className="input-group">
          <label className="input-label">Price:</label>
          <input
            type="number"
            className="shop-input"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="e.g., 30"
          />
        </div>

        <div className="input-group">
          <label className="input-label">Quantity:</label>
          <input
            type="text"
            className="shop-input"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            placeholder="e.g., 5KG or 10"
          />
        </div>

        <button type="submit" className="add-button">
          ADD TO SHOP
        </button>
      </form>

      {/* Display List Section */}
      <div className="list-container">
        <h3 className="inventory-title">Available Inventory</h3>
        
        {shopItems.length === 0 ? (
          <p className="empty-text">No vegetables available in shop.</p>
        ) : (
          shopItems.map((item) => (
            <div key={item.id} className="item-row">
              <div className="item-details">
                <span className="item-name">{item.name}</span>
                <span className="badge-price">RS: {item.price}</span>
                <span className="badge-quantity">{item.quantity} {item.unit}</span>
              </div>
              
              <div className="button-group">
                <button onClick={() => handleBuyItem(item.id)} className="buy-button">
                  Buy
                </button>
                <button onClick={() => handleDeleteItem(item.id)} className="delete-button">
                  Delete
                </button>
              </div>
            </div>
          ))
        )}

        <div className="total-section">
          <strong>Total Items:</strong>
          <span className="total-badge">{shopItems.length}</span>
        </div>
      </div>
    </div>
  );
}