import hairStyle from "../assets/services/hairStyling.webp";
import makeup from "../assets/services/makeup.webp";
import facials from "../assets/services/facials.webp";
import nailCare from "../assets/services/nailCare.webp";

const ServicesSection = () => {
  const services = [
    {
      name: "Hair Styling",
      desc: "Trendy cuts and styles for every occasion.",
      img: hairStyle,
    },
    {
      name: "Makeup",
      desc: "Professional makeup to enhance your natural beauty.",
      img: makeup,
    },
    {
      name: "Facials",
      desc: "Rejuvenating treatments for glowing skin.",
      img: facials,
    },
    {
      name: "Nail Care",
      desc: "Manicures, pedicures, and beautiful nail arts.",
      img: nailCare,
    },
  ];

  return (
    <section id="services" className="py-5 bg-dark">
      <div className="container text-center mt-5">
        <h2 className="fw-bold mb-4 text-white">Our Services</h2>
        <div className="row">
          {services.map((service, index) => (
            <div className="col-md-3 mb-4" key={index}>
              <div className="card h-100 shadow-sm border-0">
                <div className="card-body">
                  <h5 className="card-title">{service.name}</h5>
                  <p className="card-text">{service.desc}</p>
                  <img
                    src={service.img}
                    alt="service-img"
                    className="img-fluid rounded-top w-100 object-fit-cover"
                    style={{ height: "220px" }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
