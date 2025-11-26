'use client';

export default function About() {
  return (
    <section className="intro-style1 p-0">
      <div className="container">
        <div className="sec-head mb-80px" data-ui-animate data-delay="0.2">
          <h6 className="bord mb-50px text-uppercase">About Company</h6>
        </div>
        <div className="row">
          <div className="col-lg-4" data-ui-animate data-delay="0.3">
            <div>
              <div className="fit-vid fit-img border-radius-30px">
                <video loop muted autoPlay className="bgvid" playsInline>
                  <source src="/assets/imgs/works/w8.mp4" type="video/mp4" />
                </video>
              </div>
              <div className="box-bord mt-30px border-radius-30px v-align-between">
                <img src="/assets/imgs/shape1.png" className="w-80px" alt="" />
                <p className="fs-13">We help to build the essence of your brand</p>
              </div>
            </div>
          </div>
          <div className="col-lg-8" data-ui-animate data-delay="0.4">
            <div>
              <h2 className="text-indent">
                We help business elevate their value through custom software development, product design, QA & consulting services.
              </h2>
            </div>
            <div className="row mt-50px">
              <div className="col-lg-4 col-md-6">
                <div className="mt-50px">
                  <h6 className="text-uppercase fs-14 pb-15px mb-30px line-bottom border-color-transparent-white-light">
                    Satisfied customers
                  </h6>
                  <h2 className="fs-90 fw-100 mb-15px">
                    98<span className="fs-30">%</span>
                  </h2>
                  <p>My goal is to capture the real, raw emotions</p>
                </div>
              </div>
              <div className="col-lg-4 offset-lg-2 col-md-6">
                <div className="mt-50px">
                  <h6 className="text-uppercase fs-14 pb-15px mb-30px line-bottom border-color-transparent-white-light">
                    Projects completed
                  </h6>
                  <h2 className="fs-90 fw-100 mb-15px">2k+</h2>
                  <p>My goal is to capture the real, raw emotions</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
