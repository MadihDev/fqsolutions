'use client';

export default function Features() {
  const features = [
    {
      icon: '/assets/imgs/serv/1.svg',
      title: 'Innovative \n Creativity',
      desc: 'We merge art and technology to create solutions that break the mold and capture attention.',
      bg: '',
      mt: 'mb-60px'
    },
    {
      icon: '/assets/imgs/serv/2.svg',
      title: 'Collaborative \n Partnership',
      desc: 'Your vision unite to form a powerful team, ensuring that every project reflects your unique identity.',
      bg: 'bg-light',
      mt: 'mt-60px mb-60px'
    },
    {
      icon: '/assets/imgs/serv/7.svg',
      title: 'Results-Driven \n Strategy',
      desc: 'We focus on delivering tangible, measurable results that drive your brand\'s success.',
      bg: '',
      mt: 'mt-60px mb-60px'
    },
    {
      icon: '/assets/imgs/serv/6.svg',
      title: 'Transparent \n Communication',
      desc: 'We maintain open, honest dialogue throughout every step of the ensuring you\'re always.',
      bg: 'bg-light main-colorbg',
      mt: 'mt-60px'
    },
    {
      icon: '/assets/imgs/serv/5.svg',
      title: 'Passion \n for Impact',
      desc: 'Driven by creativity and a commitment to excellence, that not only look impressive.',
      bg: '',
      mt: 'mt-60px'
    }
  ];

  return (
    <section className="features pt-0">
      <div className="container">
        <div className="sec-head text-align-center stack-title text-uppercase md-hide">
          <h2>approach</h2>
        </div>
        <div className="row">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`col-lg-3 ${index === 1 ? 'offset-lg-6' : index === 2 ? 'offset-lg-5' : index === 3 ? 'offset-lg-2' : index === 4 ? 'offset-lg-3' : ''} col-md-6`}
              data-ui-animate
              data-delay="0.2"
            >
              <div className={`item ${feature.mt} ${feature.bg}`}>
                <div className="w-60px mb-30px">
                  <img src={feature.icon} alt="" />
                </div>
                <h6 className="mb-80px" dangerouslySetInnerHTML={{ __html: feature.title.replace('\n', '<br />') }} />
                <p>{feature.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
