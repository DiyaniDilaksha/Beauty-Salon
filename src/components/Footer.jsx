const Footer = () => {
  return (
    <footer className="text-center text-lg-start text-light pt-4 custom-footer ">
      <div className="container pb-3">
        <div className="row align-items-start">
          <div className="col-lg-4 col-md-6 mb-4 mb-lg-0 text-center text-lg-start">
            <h5 className="fw-bold mb-3">Contact Us</h5>
            <p className="mb-1">
              <i className="fas fa-map-marker-alt me-2"></i>
              123 Glow Street, Colombo, Sri Lanka
            </p>
            <p className="mb-0">
              <i className="fas fa-phone-alt me-2"></i>
              +94 71 234 5678
            </p>
          </div>

          <div className="col-lg-4 col-md-6 mb-4 mb-lg-0 text-center">
            <h5 className="fw-bold mb-3">Follow Us</h5>
            <div>
              <a
                href="mailto:info@glowhaus.com"
                className="mx-2 text-decoration-none text-light"
              >
                <i className="fas fa-envelope fa-lg"></i>
              </a>
              <a href="#" className="mx-2 text-decoration-none text-light">
                <i className="fab fa-facebook-f fa-lg"></i>
              </a>
              <a href="#" className="mx-2 text-decoration-none text-light">
                <i className="fab fa-instagram fa-lg"></i>
              </a>
              <a href="#" className="mx-2 text-decoration-none text-light">
                <i className="fab fa-twitter fa-lg"></i>
              </a>
            </div>
          </div>

          <div className="col-lg-4 col-md-12 text-center text-lg-end">
            <h5 className="fw-bold mb-3">Site Map</h5>
            <ul className="list-unstyled mb-0">
              <li>
                <a
                  href="#"
                  className="text-decoration-none text-light d-block mb-1"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-decoration-none text-light d-block mb-1"
                >
                  Terms & Conditions
                </a>
              </li>
              <li>
                <a href="#" className="text-decoration-none text-light d-block">
                  Help & Support
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="text-center py-3 border-top border-secondary">
        © 2025 GlowHaus. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
