import { Link } from "react-router-dom";

function ProductCard({ product }) {
  const imageUrl = product.image
    ? (product.image.startsWith('http') 
        ? product.image 
        : `http://127.0.0.1:8000/storage/${product.image}`
      )
    : "https://via.placeholder.com/200";

  return (
    <div className="card product-card h-100">
      <img 
        src={imageUrl} 
        className="card-img-top product-image"
        alt={product.product_name} 
      />

      <div className="card-body d-flex flex-column">
        <h5 className="card-title text-center">{product.product_name}</h5>

        <p className="card-text fw-bold text-danger text-center">
          {Number(product.price).toLocaleString()} ₫
        </p>

        <p className="card-text text-center">
          {product.description}
        </p>

        <Link 
          to={`/product/${product.product_code}`} 
          className="btn btn-primary mt-auto"
        >
          Xem chi tiết
        </Link>
      </div>
    </div>
  );
}

export default ProductCard;
