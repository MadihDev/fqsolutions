'use client';

import Link from 'next/link';

export default function Team() {
  const team = [
    { name: 'Ricardo P. Winslow', role: 'founder', image: '/assets/imgs/team/1.png' },
    { name: 'Carlos E. Ashcroft', role: 'UI/UX Designer', image: '/assets/imgs/team/2.png' },
    { name: 'Santiago G. Drayton', role: 'Web Developer', image: '/assets/imgs/team/3.png' },
    { name: 'Gabriel O. Eastwood', role: 'Manager', image: '/assets/imgs/team/4.png' },
    { name: 'Marco L. Caldwell', role: 'CEO', image: '/assets/imgs/team/5.png' }
  ];

  return (
    <section className="team-reval position-relative">
      <div className="container">
        <div className="sec-head mb-80px" data-ui-animate data-delay="0.2">
          <div className="row">
            <div className="col-lg-6">
              <span className="butn-bord-sm mb-15px">Our Team</span>
              <h2 className="fw-400">Meet our team behind the creative work.</h2>
            </div>
            <div className="col-lg-6 d-flex justify-content-end align-items-center">
              <div>
                <Link href="/team" className="butn-more d-flex align-items-center">
                  <span className="text-uppercase fs-14 fw-500">Join to team</span>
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
        <div className="row" data-ui-animate data-delay="0.4">
          <div className="col-12">
            {team.map((member, index) => (
              <div
                key={index}
                className="item-row hover-reveal-item pb-40px border-color-transparent-white-light line-bottom position-relative"
              >
                <div className="row align-items-center">
                  <div className="col-lg-3">
                    <div>
                      <span>{member.role}</span>
                    </div>
                  </div>
                  <div className="col-lg-6">
                    <div className="text-align-center">
                      <h3>{member.name}</h3>
                    </div>
                  </div>
                  <div className="col-lg-3">
                    <div className="social-icon">
                      <a href="#0"><i className="fa-brands fa-x-twitter"></i></a>
                      <a href="#0"><i className="fa-brands fa-dribbble"></i></a>
                      <a href="#0"><i className="fa-brands fa-behance"></i></a>
                    </div>
                  </div>
                </div>
                <div className="award-reveal-img bg-img" data-background={member.image}></div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="shape-top-left w-300px opacity-1" data-speed="0.9" data-lag="0">
        <img src="/assets/imgs/mshap2.webp" alt="" />
      </div>
    </section>
  );
}
