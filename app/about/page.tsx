import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function AboutPage() {
  return (
    <>
      <Navbar />
      
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <main className="o-hidden">
            {/* Page Header */}
            <header className="page-header-cerv bg-img section-padding parallaxie" data-background="/assets/imgs/hero/4.jpg" data-overlay-dark="6">
              <div className="container">
                <div className="row justify-content-center">
                  <div className="col-lg-10">
                    <div className="caption text-center">
                      <h1 className="mb-10px">About Us</h1>
                      <p>We are a creative digital agency</p>
                    </div>
                  </div>
                </div>
              </div>
            </header>

            {/* About Section */}
            <section className="about section-padding">
              <div className="container">
                <div className="row">
                  <div className="col-lg-6">
                    <div className="img">
                      <img src="/assets/imgs/intro/01.png" alt="" className="border-radius-30px" />
                    </div>
                  </div>
                  <div className="col-lg-6">
                    <div className="cont">
                      <h6 className="sub-title main-color mb-15px">About Our Agency</h6>
                      <h2 className="mb-30px">Were a digital agency focused on creative and results-driven solutions</h2>
                      <p className="mb-30px">
                        We help businesses elevate their value through custom software development, product design, QA and consulting services. We bring unmatched expertise to harness the potential of todays technology to solve the most complex business problems.
                      </p>
                      <ul className="rest">
                        <li className="mb-10px"><i className="fa-solid fa-check mr-10px main-color"></i> Award-winning design team</li>
                        <li className="mb-10px"><i className="fa-solid fa-check mr-10px main-color"></i> 10+ years of experience</li>
                        <li className="mb-10px"><i className="fa-solid fa-check mr-10px main-color"></i> 200+ successful projects</li>
                        <li className="mb-10px"><i className="fa-solid fa-check mr-10px main-color"></i> Expert development team</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <Footer />
          </main>
        </div>
      </div>
    </>
  );
}
