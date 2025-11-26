import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Our Team - Mivon Agency',
  description: 'Modern design create timeless brand identities',
};

export default function Team() {
  const teamMembers = [
    { id: 1, name: 'Ehor Vashchuk', role: 'Webflow Designer', image: '/assets/imgs/team/1.png' },
    { id: 2, name: 'Sarah Johnson', role: 'UI/UX Designer', image: '/assets/imgs/team/2.png' },
    { id: 3, name: 'Michael Chen', role: 'Creative Director', image: '/assets/imgs/team/3.png' },
    { id: 4, name: 'Emma Wilson', role: 'Brand Strategist', image: '/assets/imgs/team/4.png' },
    { id: 5, name: 'David Miller', role: 'Frontend Developer', image: '/assets/imgs/team/5.png' },
    { id: 6, name: 'Lisa Anderson', role: 'Content Writer', image: '/assets/imgs/team/2.png' },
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
                      <span className="butn-bord-sm mb-15px">Our Team</span>
                    </div>
                  </div>
                  <div className="col-lg-10">
                    <div>
                      <h1 className="fs-80">Modern design create timeless brand identities.</h1>
                    </div>
                  </div>
                </div>
              </div>
              <div className="container-xxl">
                <div className="o-hidden border-radius-100px h-700px">
                  <div className="bg-img background-position-center h-800px"
                    style={{ backgroundImage: 'url(/assets/imgs/intro/h10.png)' }}>
                  </div>
                </div>
              </div>
            </header>

            {/* Team Grid */}
            <section className="team-style1">
              <div className="container">
                <div className="sec-head bord mb-30px">
                  <div className="row">
                    <div className="col-lg-3">
                      <h6 className="text-uppercase">Our Team</h6>
                    </div>
                    <div className="col-lg-6">
                      <div>
                        <h2 className="fs-60 text-uppercase">
                          <span className="opacity-7 d-inline">Meet our</span>
                          <br /> team behind the work.
                        </h2>
                      </div>
                    </div>
                    <div className="col-lg-3 d-flex justify-content-end">
                      <div>
                        <a href="#0" className="butn-more d-flex align-items-center">
                          <span className="text-uppercase fs-14 fw-500">Join to us</span>
                          <span className="arrow-icon">
                            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <path d="M7 11.5H17.0635M17.0635 11.5L12.5635 7M17.0635 11.5L12.5635 16"></path>
                            </svg>
                            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <path d="M7 11.5H17.0635M17.0635 11.5L12.5635 7M17.0635 11.5L12.5635 16"></path>
                            </svg>
                          </span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="row">
                  {teamMembers.map((member) => (
                    <div key={member.id} className="col-lg-4 col-md-6">
                      <div className="item p-25px border-radius-15px mt-50px">
                        <div className="fit-img position-relative h-450px o-hidden border-radius-10px mb-20px">
                          <img src={member.image} alt={member.name} />
                          <div className="social-icon-circle">
                            <a href="#"> <i className="fab fa-x-twitter"></i> </a>
                            <a href="#"> <i className="fab fa-facebook-f"></i> </a>
                            <a href="#"> <i className="fab fa-instagram"></i> </a>
                            <a href="#"> <i className="fab fa-linkedin-in"></i> </a>
                          </div>
                        </div>
                        <div className="info d-flex justify-content-between">
                          <h6>{member.name}</h6>
                          <span className="opacity-5 fs-14">{member.role}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Marquee */}
            <div className="main-marq xlrg with-shad">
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
              </div>
            </div>

            <Footer />
          </main>
        </div>
      </div>
    </>
  );
}
