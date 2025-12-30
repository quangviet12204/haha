import { useEffect } from "react";
import "./Aboutme.css";
import "bootstrap/dist/css/bootstrap.min.css";
import AOS from "aos";
import "aos/dist/aos.css";

function About() {
  useEffect(() => {
    AOS.init({
      duration: 1400,
      once: true,
      easing: "ease-in-out",
      offset: 120
    });
  }, []);

  return (
    <section className="about-me-section neon-theme">
      <div className="container about-wrapper">
        <div className="row justify-content-center">
          <div
            className="col-lg-8 text-center card p-4 shadow-lg about-card"
            data-aos="zoom-in"
          >
            <h1 className="mb-3 fw-bold neon-title" data-aos="fade-down">
              About Us - Phone Store
            </h1>

            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbLdQcnKLahi58mzsuvPByCTBMbnOjf7LINg&s"
              className="about-img"
              alt="Phone Store"
              data-aos="fade-up"
            />

            <p className="mt-3 fs-5 intro-text" data-aos="fade-up">
              Chúng tôi là cửa hàng chuyên cung cấp các sản phẩm điện thoại mới nhất,
              chính hãng với giá tốt nhất. Cam kết chất lượng - uy tín - bảo hành đầy đủ.
            </p>

            <div className="row text-center mt-4">
              <div className="col-md-4 stat-card" data-aos="flip-left">
                <h4 className="fw-bold count glow">10+</h4>
                <p>Năm kinh nghiệm</p>
              </div>

              <div className="col-md-4 stat-card" data-aos="flip-up">
                <h4 className="fw-bold count glow">5000+</h4>
                <p>Khách hàng tin dùng</p>
              </div>

              <div className="col-md-4 stat-card" data-aos="flip-right">
                <h4 className="fw-bold count glow">100%</h4>
                <p>Hài lòng</p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
