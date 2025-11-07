import aboutImg from "../assets/aboutImg.webp"; // Add your image

const AboutSection = () => {
  return (
    <section id="about" className="py-5">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-md-6">
            <img
              src={aboutImg}
              alt="About Salon"
              className="img-fluid rounded shadow-sm"
            />
          </div>
          <div className="col-md-6 mt-4 mt-md-0">
            <h2 className="fw-bold mb-3">About Our Salon</h2>
            <p>
              At GlowHaus, we believe beauty is confidence. Our team of
              experienced professionals offers top-notch beauty services using
              premium products in a relaxing environment.
            </p>
            <p>
              Whether you’re preparing for a special occasion or just need a
              little self-care, we’re here to make you shine.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
