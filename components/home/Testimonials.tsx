'use client';

export default function Testimonials() {
  const testimonials = [
    {
      name: 'Carol Buyers',
      role: 'Project Manager, Buildwave',
      location: 'New York City, New York',
      image: '/assets/imgs/testim/1.jpeg',
      text: 'Working with was an outstanding experience. Their ability to understand our vision.',
      logo: '/assets/imgs/testim/envato-logo.svg'
    },
    {
      name: 'B. Gordon',
      role: 'Project Manager, Buildwave',
      location: 'New York City, New York',
      image: '/assets/imgs/testim/2.jpeg',
      text: 'Awesome! Working with Mivon has transformed our operations.',
      logo: '/assets/imgs/testim/envato-logo.svg'
    },
    {
      name: 'Carol Buyers',
      role: 'Project Manager, Buildwave',
      location: 'New York City, New York',
      image: '/assets/imgs/testim/3.jpeg',
      text: ' The team is truly exceptional!',
      logo: '/assets/imgs/testim/envato-logo.svg'
    },
    {
      name: 'Denis Slavska',
      role: 'CTO, Ailitic',
      location: 'New York City, New York',
      image: '/assets/imgs/testim/4.jpeg',
      text: 'Working with was an outstanding experience. Their ability to understand our vision.',
      logo: '/assets/imgs/testim/envato-logo.svg'
    }
  ];

  return (
    <section className="testim-style3">
      <div className="container">
        <div className="sec-head tobotm" data-ui-animate data-delay="0.2">
          <h2 className="fs-100 fw-300">clients<br /> testimonials</h2>
        </div>
        <div className="swiper-container">
          <div className="swiper-wrapper">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="swiper-slide">
                <div className="item v-align-between h-100 border-radius-30px">
                  <div>
                    <div className="info d-flex justify-content-between">
                      <div className="d-flex align-items-center">
                        <div className="fit-img h-80px w-80px border-radius-50 o-hidden">
                          <img src={testimonial.image} alt={testimonial.name} />
                        </div>
                      </div>
                      <div className="d-flex align-items-center">
                        <a href="#0">
                          <img src={testimonial.logo} className="w-80px" alt="" />
                        </a>
                      </div>
                    </div>
                    <div className="mt-30px">
                      <h5 className="fw-300">{testimonial.text}</h5>
                    </div>
                  </div>
                  <div className="mt-80px pl-30px ml-30px line-left border-color-transparent-white-light">
                    <h6 className="fs-18">{testimonial.name}</h6>
                    <span className="opacity-7 fs-13 d-block mt-5px">{testimonial.role}</span>
                    <span className="opacity-7 fs-13 d-block mt-5px">{testimonial.location}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
