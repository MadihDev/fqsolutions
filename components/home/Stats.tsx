'use client';

export default function Stats() {
  return (
    <section className="intro-style3 pb-0">
      <div className="container">
        <div className="row">
          <div className="col-lg-3 col-md-6 md-mb30" data-ui-animate data-delay="0.2">
            <div className="fit-img border-radius-30px o-hidden h-400px">
              <img src="/assets/imgs/intro/01.png" alt="" />
            </div>
          </div>
          <div className="col-lg-3 col-md-6 md-mb30" data-ui-animate data-delay="0.3">
            <div className="bord h-100 border-radius-30px pt-40px pb-40px v-align-between text-align-center">
              <h2 className="fs-90 mozilla-font mb-15px">60+</h2>
              <span>Brands Launched <br /> or Rebranded</span>
            </div>
          </div>
          <div className="col-lg-3 col-md-6 sm-mb30" data-ui-animate data-delay="0.4">
            <div className="fit-img border-radius-30px o-hidden h-400px">
              <img src="/assets/imgs/intro/h3.jpg" alt="" />
            </div>
          </div>
          <div className="col-lg-3 col-md-6" data-ui-animate data-delay="0.5">
            <div className="main-colorbg2 h-100 border-radius-30px pt-40px pb-40px v-align-between text-align-center">
              <h2 className="fs-90 mozilla-font mb-15px">97%</h2>
              <span>Rating by 200k+ <br /> clients world-wide</span>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-lg-5" data-ui-animate data-delay="0.6">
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
          <div className="col-lg-7" data-ui-animate data-delay="0.7">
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
                    <p>Of customers recommend <br /> awesome services.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
