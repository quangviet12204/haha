import { useEffect, useState } from "react";
import api from "../services/productApi";

function ProductList() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    api.get("/products")
      .then(res => {
        setProducts(res.data.data);
      })
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="product-grid">
      {products.map(p => (
        <div className="product-card" key={p.product_code}>
          <img
            src={
              p.image
                ? `http://127.0.0.1:8000/storage/${p.image}`
                : "/no-image.png"
            }
            alt={p.product_name}
          />
          <h3>{p.product_name}</h3>
          <p>${p.price}</p>
        </div>
      ))}
    </div>
  );
}

export default ProductList;
