'use client';

import Link from 'next/link';

export default function Services() {
  const services = [
    {
      num: '001',
      title: 'Digital Marketing',
      desc: 'Maximise your online presence with our performance-driven digital marketing services.',
      tags: ['SEO', 'Marketing Automation', 'Digital Strategy', 'Email Marketing'],
      image: '/assets/imgs/serv/sr1.png',
      bg: 'sub-bg'
    },
    {
      num: '002',
      title: 'Product design',
      desc: 'Digital designs that help brands move faster and convert better.',
      tags: ['Brand Identity', 'Graphic Design', 'Creative Direction'],
      image: '/assets/imgs/serv/sr4.png',
      bg: 'main-colorbg bg-light'
    },
    {
      num: '003',
      title: 'Branding Strategy',
      desc: 'Maximise your online presence with our performance-driven digital marketing services.',
      tags: ['Mobile App', 'Brand Identity', 'Digital Strategy'],
      image: '/assets/imgs/serv/sr2.png',
      bg: 'bg-light'
    },
    {
      num: '004',
      title: 'Search Engine Optimization',
      desc: 'From brand strategy to immersive digital experiences, we offer end-to-end creative solutions.',
      tags: ['SEO', 'Marketing Automation', 'Digital Strategy', 'Email Marketing'],
      image: '/assets/imgs/serv/sr3.png',
      bg: 'main-colorbg2 bg-light'
    }
  ];

  return (
    <section className="serv-style2">
      <div className="container">
        <div className="cardStacking">
          <div className="cardStacking__cards row">
            {services.map((service, index) => (
              <div key={index} className="stackCard col-lg-12 col-md-6 mb-20px">
                <div className={`item row ${service.bg} border-radius-30px`}>
                  <div className="col-lg-5">
                    <div className="cont h-100 v-align-between">
                      <div>
                        <h6 className="mb-15px">{service.num}</h6>
                        <h2 className="fs-60">
                          <Link href="/services">{service.title}</Link>
                        </h2>
                      </div>
                      <div className="mt-40px">
                        <p>{service.desc}</p>
                        <div className="tags mt-20px">
                          {service.tags.map((tag, i) => (
                            <span key={i}>{tag}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-6 offset-lg-1 p-0 md-hide">
                    <div className="fit-img h-100">
                      <img src={service.image} alt={service.title} />
                    </div>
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
