import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';

export const metadata = {
  title: 'Our Services - Mivon Agency',
  description: 'We design experiences that are beautiful & functional',
};

export default function Services() {
  const services = [
    {
      id: 1,
      title: 'Product design',
      description: 'Mivon offers tailored portfolio design services that empower modern creatives to showcase their work effectively and confidently.',
      image: '/assets/imgs/serv/s1.jpg',
      slug: 'product-design'
    },
    {
      id: 2,
      title: 'Web design',
      description: 'Mivon offers tailored portfolio design services that empower modern creatives to showcase their work effectively and confidently.',
      image: '/assets/imgs/serv/s3.jpg',
      slug: 'web-design'
    },
    {
      id: 3,
      title: 'Seo & Marketing',
      description: 'Mivon offers tailored portfolio design services that empower modern creatives to showcase their work effectively and confidently.',
      image: '/assets/imgs/serv/s2.jpg',
      slug: 'seo-marketing'
    },
    {
      id: 4,
      title: 'Branding',
      description: 'Mivon offers tailored portfolio design services that empower modern creatives to showcase their work effectively and confidently.',
      image: '/assets/imgs/serv/s4.jpg',
      slug: 'branding'
    }
  ];

  return (
    <>
      <Navbar />
      
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <main className="o-hidden">
            
            {/* Header */}
            <header className="pg-hero">
              <div className="container">
                <div className="row mb-80px">
                  <div className="col-lg-2">
                    <div className="pt-15px">
                      <span className="butn-bord-sm mb-15px">Our Services</span>
                    </div>
                  </div>
                  <div className="col-lg-10">
                    <div>
                      <h1 className="fs-80">We design experiences that are beautiful & functional.</h1>
                    </div>
                  </div>
                </div>
                
                {/* Stats */}
                <div className="intro-style3">
                  <div className="row">
                    <div className="col-lg-5">
                      <div className="bg-light main-colorbg box-bgimg1 h-400px border-radius-30px o-hidden mt-30px v-align-between h-100 text-align-right">
                        <div>
                          <h2 className="fs-100 mozilla-font">2k+</h2>
                          <p>Successfully <br /> completed projects</p>
                        </div>
                        <div>
                          <span className="butn-bord-sm mt-15px">Facts & Numbers</span>
                        </div>
                      </div>
                    </div>
                    <div className="col-lg-7">
                      <div className="sub-bg box-bgimg h-400px border-radius-30px o-hidden mt-30px">
                        <div className="row h-100">
                          <div className="col-sm-6 v-align-between h-100">
                            <div className="user-imgs style1 mb-15px">
                              <span className="fit-img">
                                <img src="/assets/imgs/team/1.png" alt="" />
                              </span>
                              <span className="fit-img bg-light p-5px">
                                <img src="/assets/imgs/star.png" alt="" />
                              </span>
                              <span className="fit-img">
                                <img src="/assets/imgs/team/3.png" alt="" />
                              </span>
                            </div>
                            <div>
                              <h2 className="fs-100 mozilla-font">80%</h2>
                              <p>Of customers recommend <br />
                                awesome services.</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </header>

            {/* Services Grid */}
            <section className="serv-style5 interactive-sec">
              <div className="container">
                <div className="sec-head bord mb-80px">
                  <div className="row justify-content-between">
                    <div className="col-lg-3">
                      <h6 className="text-uppercase">Our capabilities</h6>
                    </div>
                    <div className="col-lg-3 d-flex justify-content-end">
                      <div>
                        <Link href="/pricing" className="butn-more d-flex align-items-center">
                          <span className="text-uppercase fs-14 fw-500">See Pricing</span>
                          <span className="arrow-icon">
                            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <path d="M7 11.5H17.0635M17.0635 11.5L12.5635 7M17.0635 11.5L12.5635 16"></path>
                            </svg>
                            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <path d="M7 11.5H17.0635M17.0635 11.5L12.5635 7M17.0635 11.5L12.5635 16"></path>
                            </svg>
                          </span>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="row">
                  {services.map((service, index) => (
                    <div key={service.id} className="col-lg-6 mb-50px">
                      <div className="item">
                        <div className="img fit-img h-400px border-radius-30px o-hidden mb-30px">
                          <img src={service.image} alt={service.title} />
                        </div>
                        <div className="cont">
                          <h3 className="fs-50 mb-20px">{service.title}</h3>
                          <p className="fs-14 mb-30px">{service.description}</p>
                          <Link href={`/services/${service.slug}`} className="butn-arrow butn-full butn-rounded">
                            <span className="text-uppercase fs-14 fw-500">Read More</span>
                            <span className="arrow-icon">
                              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M7 11.5H17.0635M17.0635 11.5L12.5635 7M17.0635 11.5L12.5635 16"></path>
                              </svg>
                              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M7 11.5H17.0635M17.0635 11.5L12.5635 7M17.0635 11.5L12.5635 16"></path>
                              </svg>
                            </span>
                          </Link>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Marquee */}
            <div className="main-marq xlrg with-shad mt-80px">
              <div className="slide-har st1 opacity-5">
                <div className="box d-flex align-items-center">
                  <div className="item">
                    <h4>Digital Agency</h4>
                  </div>
                  <div className="item">
                    <div className="w-70px">
                      <img src="/assets/imgs/star.svg" alt="" />
                    </div>
                  </div>
                  <div className="item">
                    <h4>Marketing</h4>
                  </div>
                  <div className="item">
                    <div className="w-70px">
                      <img src="/assets/imgs/star.svg" alt="" />
                    </div>
                  </div>
                  <div className="item">
                    <h4>Creative agency</h4>
                  </div>
                  <div className="item">
                    <div className="w-70px">
                      <img src="/assets/imgs/star.svg" alt="" />
                    </div>
                  </div>
                </div>
                <div className="box d-flex align-items-center">
                  <div className="item">
                    <h4>Digital Agency</h4>
                  </div>
                  <div className="item">
                    <div className="w-70px">
                      <img src="/assets/imgs/star.svg" alt="" />
                    </div>
                  </div>
                  <div className="item">
                    <h4>Marketing</h4>
                  </div>
                  <div className="item">
                    <div className="w-70px">
                      <img src="/assets/imgs/star.svg" alt="" />
                    </div>
                  </div>
                  <div className="item">
                    <h4>Creative agency</h4>
                  </div>
                  <div className="item">
                    <div className="w-70px">
                      <img src="/assets/imgs/star.svg" alt="" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <Footer />
          </main>
        </div>
      </div>
    </>
  );
}
