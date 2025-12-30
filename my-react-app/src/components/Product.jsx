import { useEffect, useState } from "react";

function Product() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/products")
      .then(res => res.json())
      .then(data => setProducts(data));
  }, []);

  return (
    <div>
      <h1>Product List</h1>

      {products.length === 0 && <p>No Data</p>}

      {products.map(p => (
        <div key={p.product_code}>
          <h2>{p.product_name}</h2>
          <p>Price: {p.price}</p>
        </div>
      ))}
    </div>
  );
}

export default Product;
