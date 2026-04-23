import React from "react";

function App() {
  const products = [
    { id: 1, name: "Phone", price: 20000 },
    { id: 2, name: "Laptop", price: 50000 },
    { id: 3, name: "Headphones", price: 2000 }
  ];

  return (
    <div style={{ textAlign: "center" }}>
      <h1>E-Commerce Store</h1>

      <h2>Products</h2>

      {products.map((product) => (
        <div key={product.id} style={{ margin: "20px" }}>
          <h3>{product.name}</h3>
          <p>Price: ₹{product.price}</p>
          <button onClick={() => alert(`${product.name} added to cart`)}>
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
}

export default App;