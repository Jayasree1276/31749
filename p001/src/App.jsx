import React, { useState } from "react";

function App() {
  // Step 1: Define products array
  const products = [
    { name: "Notebook", price: 50, category: "Stationery" },
    { name: "Pen", price: 10, category: "Stationery" },
    { name: "Backpack", price: 800, category: "Bags" },
    { name: "Laptop", price: 55000, category: "Electronics" },
    { name: "Headphones", price: 2000, category: "Electronics" },
  ];

  // Step 2: useState for selected category
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Step 3: Filter products based on category
  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h2>🛍️ Product List with Category Filter</h2>

      {/* Category Buttons */}
      <div style={{ marginBottom: "20px" }}>
        {["All", "Stationery", "Bags", "Electronics"].map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            style={{
              margin: "5px",
              padding: "10px 15px",
              backgroundColor: selectedCategory === cat ? "#007bff" : "#ccc",
              color: "white",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Product List */}
      <ul style={{ listStyle: "none", padding: 0 }}>
        {filteredProducts.map((product, index) => (
          <li
            key={index}
            style={{
              border: "1px solid #ddd",
              margin: "10px auto",
              width: "250px",
              padding: "10px",
              borderRadius: "8px",
            }}
          >
            <h3>{product.name}</h3>
            <p>Price: ₹{product.price}</p>
            <p>Category: {product.category}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
