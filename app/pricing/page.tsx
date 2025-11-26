import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';

export const metadata = {
  title: 'Pricing - Mivon Agency',
  description: 'Discover the perfect plan to power your AI vision',
};

export default function Pricing() {
  const pricingPlans = [
    {
      id: 1,
      name: 'Starter',
      price: '$9.00',
      period: 'Per Month',
      features: [
        { name: 'Marketing strategy', included: true },
        { name: 'Competitive work analysis', included: true },
        { name: 'Social media share audit', included: false },
        { name: 'Monthly management', included: false },
      ],
      active: false
    },
    {
      id: 2,
      name: 'Professional',
      price: '$12.00',
      period: 'Per Month',
      features: [
        { name: 'Marketing strategy', included: true },
        { name: 'Competitive work analysis', included: true },
        { name: 'Social media share audit', included: true },
        { name: 'Monthly management', included: false },
      ],
      active: true
    },
    {
      id: 3,
      name: 'Enterprise',
      price: '$18.00',
      period: 'Per Month',
      features: [
        { name: 'Marketing strategy', included: true },
        { name: 'Competitive work analysis', included: true },
        { name: 'Social media share audit', included: true },
        { name: 'Monthly management', included: true },
      ],
      active: false
    },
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
                      <span className="butn-bord-sm mb-15px">Pricing</span>
                    </div>
                  </div>
                  <div className="col-lg-10">
                    <div>
                      <h1 className="fs-80">Discover the perfect plan to power your AI vision.</h1>
                    </div>
                  </div>
                </div>
              </div>
              <div className="container-xxl">
                <div className="o-hidden border-radius-100px h-700px">
                  <div className="bg-img background-position-center h-800px"
                    style={{ backgroundImage: 'url(/assets/imgs/intro/01.png)' }}>
                  </div>
                </div>
              </div>
            </header>

            {/* Pricing Plans */}
            <section className="price-style1">
              <div className="container">
                <div className="row justify-content-center">
                  {pricingPlans.map((plan) => (
                    <div key={plan.id} className="col-lg-4 col-md-6">
                      <div className="item border-radius-30px md-mb30">
                        <div className="info">
                          <h6 className="fw-300 text-uppercase mb-30px">{plan.name}</h6>
                          <h2 className="mb-10px">{plan.price}</h2>
                          <span>{plan.period}</span>
                        </div>
                        <ul>
                          {plan.features.map((feature, index) => (
                            <li key={index} className={!feature.included ? 'opacity-5' : ''}>
                              {feature.name}
                            </li>
                          ))}
                        </ul>
                        <Link 
                          href="/contact" 
                          className={`butn standerd border-radius-30px text-uppercase mt-40px ${plan.active ? 'active' : ''}`}
                        >
                          Join this plan
                        </Link>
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

            {/* Stats */}
            <section className="intro-style3">
              <div className="container">
                <div className="row">
                  <div className="col-lg-3 col-md-6 md-mb30">
                    <div className="fit-img border-radius-30px o-hidden h-400px">
                      <img src="/assets/imgs/intro/01.png" alt="" />
                    </div>
                  </div>
                  <div className="col-lg-3 col-md-6 md-mb30">
                    <div className="bord h-100 border-radius-30px pt-40px pb-40px v-align-between text-align-center">
                      <h2 className="fs-90 mozilla-font mb-15px">60+</h2>
                      <span>Brands Launched <br /> or Rebranded</span>
                    </div>
                  </div>
                  <div className="col-lg-3 col-md-6 md-mb30">
                    <div className="bord h-100 border-radius-30px pt-40px pb-40px v-align-between text-align-center">
                      <h2 className="fs-90 mozilla-font mb-15px">120+</h2>
                      <span>Happy <br /> Clients</span>
                    </div>
                  </div>
                  <div className="col-lg-3 col-md-6">
                    <div className="bord h-100 border-radius-30px pt-40px pb-40px v-align-between text-align-center">
                      <h2 className="fs-90 mozilla-font mb-15px">15+</h2>
                      <span>Years of <br /> Experience</span>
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
