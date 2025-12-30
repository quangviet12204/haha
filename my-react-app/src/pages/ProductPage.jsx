import { useEffect, useState } from "react";
import { getProducts } from "../services/productApi";
import ProductCard from "../components/ProductCard";

function ProductPage() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    getProducts().then(res => setProducts(res.data));
  }, []);

  return (
    <div>
      <h1 className="allstr">Tất cả sản phẩm</h1>
<br /><br />
      <div className="row">
      {products.map(p => (
          <div key={p.product_code} className="col-md-3 mb-4">
            <ProductCard product={p} />
          </div>
      ))}
    </div>
    </div>
  );
}

export default ProductPage;
