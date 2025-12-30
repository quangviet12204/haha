import "bootstrap/dist/css/bootstrap.min.css";
import "./Footer.css";
import Container from "react-bootstrap/Container";
import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaFacebook,
  FaYoutube,
  FaTiktok,
} from "react-icons/fa";

import logo from "../../assets/react.svg";

function Footer() {
  return (
    <footer className="footer bg-dark text-light py-4 mt-5">
      <Container>
        <div className="row text-center text-md-start px-3">

          {/* Cột 1: Logo */}
          <div className="col-md-3 mb-4">
            <div className="text-center">
              <img src={logo} alt="Logo" className="footer-logo mb-3" />
              <p className="text-light mb-0">Friendly Rental</p>
            </div>
          </div>

          {/* Cột 2: Company */}
          <div className="col-md-3 mb-4">
            <h5 className="fw-bold mb-3">Company</h5>
            <ul className="list-unstyled">
              <li><a href="/home" className="footer-link">Store System</a></li>
              <li><a href="https://coccoc.com/search?query=translate" className="footer-link">Online Shopping & Payment</a></li>
              <li><a href="https://coccoc.com/search?query=translate" className="footer-link">Installment Shopping</a></li>
            </ul>
          </div>

          {/* Cột 3: Policy */}
          <div className="col-md-3 mb-4">
            <h5 className="fw-bold mb-3">
              <a href="/policy" className="text-decoration-none text-light">
                Policy
              </a>
            </h5>
            <ul className="list-unstyled">
              <li><a href="/policy#termsofuse" className="footer-link">Terms of Use</a></li>
              <li><a href="/policy#deliverypolicy" className="footer-link">Delivery Policy</a></li>
              <li><a href="/policy#returnpolicy" className="footer-link">Return Policy</a></li>
              <li><a href="/policy#personal" className="footer-link">Privacy Policy</a></li>
              <li><a href="/policy#warrantypolicy" className="footer-link">Warranty Policy</a></li>
            </ul>
          </div>

          {/* Cột 4: Contact */}
          <div className="col-md-3 mb-4">
            <h5 className="fw-bold mb-3">Contact</h5>

            <p>
              <FaMapMarkerAlt className="text-warning me-2" />
              <a
                href="https://maps.app.goo.gl/v9BQwSEKPTzYPPta7"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-link text-warning"
              >
                No. 10, Tran Phu, Ha Dong, Hanoi
              </a>
            </p>

            <p><FaPhoneAlt className="text-warning me-2" />0974 681 704</p>
            <p><FaEnvelope className="text-warning me-2" />Quangviet12204@gmail.com</p>

            <div className="d-flex justify-content-center justify-content-md-start gap-3 mt-3">
              <a href="#" className="social-icon"><FaFacebook /></a>
              <a href="#" className="social-icon"><FaYoutube /></a>
              <a href="#" className="social-icon"><FaTiktok /></a>
            </div>
          </div>
        </div>

        <hr className="border-light" />

        <p className="text-center mb-0 px-3">
          © 2025 Product Management. All rights reserved.
        </p>
      </Container>
    </footer>
  );
}

export default Footer;
