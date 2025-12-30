import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProductById } from "../services/productApi";
import React from "react";
import "./ProductDetail.css";

function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    getProductById(id).then(setProduct);
  }, [id]);

  if (!product) return <p>Đang tải...</p>;

  const imageUrl = product.image
    ? (product.image.startsWith("http")
        ? product.image
        : `http://127.0.0.1:8000/storage/${product.image}`
      )
    : "https://via.placeholder.com/400";

  return (
    <section className="container my-4 ">
      <div className="card shadow-lg border-0 p-4 rounded-4 bgr">

        <div className="row align-items-center justify-content-center">

          {/* Cột hình */}
          <div className="col-md-3 image-box ima">
            <img
              src={imageUrl}
              alt={product.product_name}
              className="detail-image"
            />
          </div>

          {/* Cột nội dung */}
          <div className="col-md-5 des">
            <h2 className="fw-bold">{product.product_name}</h2>

            <h3 className="text-danger fw-bold">
              {Number(product.price).toLocaleString()} ₫
            </h3>

            <p className="text-muted">
              {product.description || "Sản phẩm chưa có mô tả."}
            </p>

            <p>
              <b><i>Tình trạng:</i></b><br/>
              - Mới 99% không bao gồm phụ kiện<br/>
              - Mới Nguyên Seal đầy đủ phụ kiện từ nhà sản xuất<br/><br/>

              <b><i>Bảo hành:</i></b><br/>
              - Mới 99%<br/>
              - Mới Nguyên Seal<br/>
              - 1 đổi 1 trong 30 ngày, bảo hành 12 tháng
            </p>

            <button className="btn btn-primary btn-lg mt-2">
              Thêm vào giỏ
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}

export default ProductDetail;
