const TestimonialsSection = () => {
  const testimonials = [
    {
      name: "Sarah",
      feedback: "Amazing experience! My hair looks perfect!",
      rating: 5,
    },
    {
      name: "Maya",
      feedback: "The staff are super friendly and professional.",
      rating: 4,
    },
    {
      name: "Ella",
      feedback: "Loved my facial treatment! Highly recommend.",
      rating: 5,
    },
  ];

  const renderStars = (rating) => {
    return (
      <div className="text-warning mb-2">
        {Array.from({ length: 5 }).map((_, i) => (
          <i
            key={i}
            className={`bi ${i < rating ? "bi-star-fill" : "bi-star"}`}
          ></i>
        ))}
      </div>
    );
  };

  return (
    <section id="testimonials" className="py-5 bg-light text-center">
      <div className="container">
        <h2 className="fw-bold mb-4">What Our Clients Say</h2>
        <div className="row">
          {testimonials.map((t, index) => (
            <div className="col-md-4 mb-4" key={index}>
              <div className="card border-0 shadow-sm p-4 h-100">
                {renderStars(t.rating)}
                <p className="fst-italic">{t.feedback}</p>
                <h6 className="fw-bold mt-3 text-primary">- {t.name}</h6>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
