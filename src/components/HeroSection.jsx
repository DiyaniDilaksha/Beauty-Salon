import heroImg from "../assets/heroImg.webp"; 

const HeroSection = () => {
 return (
    <section
      id="hero"
      className="d-flex align-items-center text-center text-white"
      style={{
        height: "70vh",
        backgroundImage: `url(${heroImg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        position: "relative",
      }}
    >
      <div className="container position-relative z-3">
        <h1 className="display-4 fw-bold">Where Elegance Meets Expertise</h1>
        <h3 className="lead mt-3">Transform Your Look with Our Signature Hair, Makeup, Facials, and Nail Care Services.</h3>
        <a href="#booking" className="btn btn-light btn-lg mt-4">
          Book Appointment
        </a>
      </div>
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: "rgba(0,0,0,0.4)",
        }}
      ></div>
    </section>
  );
}

export default HeroSection