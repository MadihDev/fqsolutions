import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';

export default function ContactPage() {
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
                      <h1 className="mb-10px">Contact Us</h1>
                      <p>Let's work together</p>
                    </div>
                  </div>
                </div>
              </div>
            </header>

            {/* Contact Section */}
            <section className="contact section-padding">
              <div className="container">
                <div className="row">
                  <div className="col-lg-4">
                    <div className="item mb-50px">
                      <span className="icon pe-7s-map-marker"></span>
                      <div className="cont">
                        <h6 className="mb-10px">Our Address</h6>
                        <p>Besòs 1, 08174 Sant Cugat del Vallès, Barcelona</p>
                      </div>
                    </div>
                    <div className="item mb-50px">
                      <span className="icon pe-7s-mail"></span>
                      <div className="cont">
                        <h6 className="mb-10px">Email Us</h6>
                        <p>hello@mivon.com</p>
                        <p>support@mivon.com</p>
                      </div>
                    </div>
                    <div className="item">
                      <span className="icon pe-7s-call"></span>
                      <div className="cont">
                        <h6 className="mb-10px">Call Us</h6>
                        <p>+2 456 34324 45</p>
                        <p>+2 456 34324 46</p>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-7 offset-lg-1">
                    <div className="form">
                      <h4 className="mb-30px">Get In Touch</h4>
                      <form>
                        <div className="row">
                          <div className="col-lg-6">
                            <div className="form-group mb-30px">
                              <input type="text" name="name" className="form-control" placeholder="Name" required />
                            </div>
                          </div>
                          <div className="col-lg-6">
                            <div className="form-group mb-30px">
                              <input type="email" name="email" className="form-control" placeholder="Email" required />
                            </div>
                          </div>
                          <div className="col-12">
                            <div className="form-group mb-30px">
                              <input type="text" name="subject" className="form-control" placeholder="Subject" required />
                            </div>
                          </div>
                          <div className="col-12">
                            <div className="form-group mb-30px">
                              <textarea name="message" className="form-control" rows={5} placeholder="Message" required></textarea>
                            </div>
                          </div>
                          <div className="col-12">
                            <button type="submit" className="butn-arrow butn-rounded main-colorbg2">
                              <span className="text-uppercase fs-14 fw-500">Send Message</span>
                              <span className="arrow-icon">
                                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                  <path d="M7 11.5H17.0635M17.0635 11.5L12.5635 7M17.0635 11.5L12.5635 16"></path>
                                </svg>
                                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                  <path d="M7 11.5H17.0635M17.0635 11.5L12.5635 7M17.0635 11.5L12.5635 16"></path>
                                </svg>
                              </span>
                            </button>
                          </div>
                        </div>
                      </form>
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
