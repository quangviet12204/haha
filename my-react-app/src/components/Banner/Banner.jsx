import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "./Banner.css";
import bn1 from "../../../public/bnslip/iphonebn1.jpg";
import bn2 from "../../../public/bnslip/iphonebn2.jpg";
import samsung1 from "../../../public/bnslip/ssbn1.png";
import samsung2 from "../../../public/bnslip/ssbn2.png";
import rog1 from "../../../public/bnslip/rog1.png";
import rog2 from "../../../public/bnslip/rog2.png";

function BannerSection() {
  return (
    <div className="banner-wrapper bgrbn">
      {/* 🎞️ BANNER CHÍNH */}
      <div className="banner-container">
        <div
          id="mainBanner"
          className="carousel slide carousel-fade"
          data-bs-ride="carousel"
          data-bs-interval="3000"
        >
          <div className="carousel-inner">
            <div className="carousel-item active">
              <img
                src="/banner.jpg"
                className="banner-image"
                alt="Main Banner"
              />
            </div>
            <div className="carousel-item">
              <img
                src="/banner2.jpg"
                className="banner-image"
                alt="iPhone Banner"
              />
            </div>
            <div className="carousel-item">
              <img
                src="/banneriphone.jpg"
                className="banner-image"
                alt="ROG Banner"
              />
            </div>
          </div>

          <button
            className="carousel-control-prev"
            type="button"
            data-bs-target="#mainBanner"
            data-bs-slide="prev"
          >
            <span className="carousel-control-prev-icon"></span>
          </button>

          <button
            className="carousel-control-next"
            type="button"
            data-bs-target="#mainBanner"
            data-bs-slide="next"
          >
            <span className="carousel-control-next-icon"></span>
          </button>
        </div>

        {/* ⭐ 3 Ô NHỎ */}
        <div className="container mt-4 bgs">
          <div className="row g-3">
            {/* Samsung */}
            <div className="col-md-4 col-12">
              <div className="border rounded shadow-sm hover-card bg-light">
                <div
                  id="samsungCarousel"
                  className="carousel slide"
                  data-bs-ride="carousel"
                >
                  <div className="carousel-inner">
                    <div className="carousel-item active">
                      <img
                        src={samsung1}
                        className="d-block w-100 rounded"
                        alt="Samsung 1"
                      />
                    </div>
                    <div className="carousel-item">
                      <img
                        src={samsung2}
                        className="d-block w-100 rounded"
                        alt="Samsung 2"
                      />
                    </div>
                  </div>

                  <button
                    className="carousel-control-prev"
                    type="button"
                    data-bs-target="#samsungCarousel"
                    data-bs-slide="prev"
                  >
                    <span className="carousel-control-prev-icon"></span>
                  </button>

                  <button
                    className="carousel-control-next"
                    type="button"
                    data-bs-target="#samsungCarousel"
                    data-bs-slide="next"
                  >
                    <span className="carousel-control-next-icon"></span>
                  </button>
                </div>

                <div className="text-center p-3">
                  <h5 className="fw-bold text-primary">Samsung Galaxy</h5>
                  <p className="mb-1">Khuyến mãi hấp dẫn</p>
                  <p className="text-muted">Trợ giá cực lớn</p>
                </div>
              </div>
            </div>

            {/* iPhone */}
            <div className="col-md-4 col-12">
              <div className="border rounded shadow-sm hover-card">
                <div
                  id="iphoneCarousel"
                  className="carousel slide"
                  data-bs-ride="carousel"
                >
                  <div className="carousel-inner">
                    <div className="carousel-item active">
                      <img
                        src={bn2}
                        className="d-block w-100 rounded"
                        alt="iPhone 1"
                      />
                    </div>
                    <div className="carousel-item">
                      <img
                        src={bn1}
                        className="d-block w-100 rounded"
                        alt="iPhone 2"
                      />
                    </div>
                  </div>

                  <button
                    className="carousel-control-prev"
                    type="button"
                    data-bs-target="#iphoneCarousel"
                    data-bs-slide="prev"
                  >
                    <span className="carousel-control-prev-icon"></span>
                  </button>

                  <button
                    className="carousel-control-next"
                    type="button"
                    data-bs-target="#iphoneCarousel"
                    data-bs-slide="next"
                  >
                    <span className="carousel-control-next-icon"></span>
                  </button>
                </div>

                <div className="text-center p-3 bg-dark text-white rounded-bottom">
                  <h5 className="fw-bold">iPhone</h5>
                  <p className="mb-1">Hiệu năng AI tiên tiến</p>
                  <p className="text-secondary">Thay đổi cách bạn làm việc</p>
                </div>
              </div>
            </div>

            {/* ROG */}
            <div className="col-md-4 col-12">
              <div className="border rounded shadow-sm hover-card bg-danger text-white">
                <div
                  id="rogCarousel"
                  className="carousel slide"
                  data-bs-ride="carousel"
                >
                  <div className="carousel-inner">
                    <div className="carousel-item active">
                      <img
                        src={rog1}
                        className="d-block w-100 rounded"
                        alt="ROG 1"
                      />
                    </div>
                    <div className="carousel-item">
                      <img
                        src={rog2}
                        className="d-block w-100 rounded"
                        alt="ROG 2"
                      />
                    </div>
                  </div>

                  <button
                    className="carousel-control-prev"
                    type="button"
                    data-bs-target="#rogCarousel"
                    data-bs-slide="prev"
                  >
                    <span className="carousel-control-prev-icon"></span>
                  </button>

                  <button
                    className="carousel-control-next"
                    type="button"
                    data-bs-target="#rogCarousel"
                    data-bs-slide="next"
                  >
                    <span className="carousel-control-next-icon"></span>
                  </button>
                </div>

                <div className="text-center p-3">
                  <h5 className="fw-bold">ROG Phone</h5>
                  <p className="mb-1">Giảm thêm 5 triệu</p>
                  <p>Trợ giá đến 4 triệu</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
        <div className="side-info bgrs">
          <div className="info-item mb-2 p-3 bg-white border rounded shadow-sm text-center">
            <h6 className="fw-bold text-success">📞 Hotline: 1800 1234</h6>
            <p className="mb-0">🛍️ Hỗ trợ mua hàng và tư vấn sản phẩm</p>
          </div>
          <div className="info-item p-3 bg-white border rounded shadow-sm text-center">
            <h6 className="fw-bold text-info">🎓 Ưu đãi cho HSSV</h6>
            <p className="mb-o">
              🎒 Tựu trường lên cấp - <b>Máy mới lên đời</b>
            </p>
            <p className="mb-0">
              📱 iPhone 17 - <b>Giảm giá 1 triệu đồng</b>
            </p>
          </div>
          <div className="info-item my-2 p-3 bg-white border rounded shadow text-center">
            <h6 className="fw-bold text-danger">♻️ Thu cũ lên đời giá hời</h6>
            <p className="mb-0">🍎 iPhone trợ giá đến 5 triệu</p>
            <p className="mb-0">📱 Samsung trợ giá đến 4 triệu</p>
            <p className="mb-0">🎮 ROG trợ giá đến 3 triệu</p>
          </div>
          <div className="info-item p-3 bg-white border rounded shadow text-small text-center">
            <h6 className="fw-bold text-warning">🚚 Giao hàng nhanh</h6>
            <p className="mb-0">
              🎁 Miễn phí vận chuyển cho đơn hàng trên 2 triệu
            </p>
            <p className="mb-0">
              ⏰ Nhận hàng trong ngày với khu vực nội thành
            </p>
            <p className="mb-0">
              💳 <b>Thanh toán an toàn</b> - Hỗ trợ COD 
            </p>
          
        </div>
      </div>
    </div>
  );
}

export default BannerSection;
