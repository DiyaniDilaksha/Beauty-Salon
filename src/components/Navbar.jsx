import "bootstrap/dist/css/bootstrap.min.css";
import logo from "../assets/logo.webp";

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm fixed-top custom-navbar">
      <div className="container">
        <a className="navbar-brand" href="#hero">
          <img
            src={logo}
            alt="GlowHaus Logo"
            height="50"
            className="d-inline-block align-text-top"
          />
        </a>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto gap-3">
            <li className="nav-item">
              <a className="nav-link text-white" href="#hero">
                Home
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link text-white" href="#about">
                About
              </a>
            </li>
             <li className="nav-item">
              <a className="nav-link text-white" href="#gallery">
                Gallery
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link text-white" href="#services">
                Services
              </a>
            </li>
           
            <li className="nav-item">
              <a className="nav-link text-white" href="/price.html" target="_blank" >
                Price
              </a>
            </li>
            <li className="nav-item">
              <a
                className="nav-link text-white btn btn-dark px-3 ms-2"
                href="#booking"
              >
                Book Now
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
