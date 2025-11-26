'use client';

import Link from 'next/link';

export default function Blog() {
  const posts = [
    {
      image: '/assets/imgs/blog/b1.png',
      category: 'Design',
      date: '25 Aug 2024',
      title: 'The top Digital Marketing for business growth'
    },
    {
      image: '/assets/imgs/blog/b2.png',
      category: 'Design',
      date: '25 Aug 2024',
      title: 'How to furnish and decorate a creative agency'
    },
    {
      image: '/assets/imgs/blog/b3.png',
      category: 'Design',
      date: '25 Aug 2024',
      title: 'The top Digital Marketing for business growth'
    },
    {
      image: '/assets/imgs/blog/b4.png',
      category: 'Design',
      date: '25 Aug 2024',
      title: 'Simple tips for effective social media marketing'
    }
  ];

  return (
    <section className="blog-style2 pt-0">
      <div className="container">
        <div className="sec-head mb-80px" data-ui-animate data-delay="0.2">
          <div className="row justify-content-center">
            <div className="col-lg-5">
              <div className="text-align-center">
                <span className="butn-bord-sm mb-15px">Our Blog</span>
                <h2 className="fs-60 fw-400">Latest creative thinking journals.</h2>
              </div>
            </div>
          </div>
        </div>
        <div className="swiper-container" data-ui-animate data-delay="0.4">
          <div className="swiper-wrapper">
            {posts.map((post, index) => (
              <div key={index} className="swiper-slide">
                <div className="item">
                  <div className="fit-img h-350px border-radius-30px o-hidden">
                    <img src={post.image} alt={post.title} />
                  </div>
                  <div className="text mt-30px">
                    <div className="info fs-13 mb-20px d-flex align-items-center">
                      <span className="opacity-7">{post.category}</span>
                      <span className="mr-15px ml-15px opacity-7">|</span>
                      <span className="fs-14 opacity-7">{post.date}</span>
                    </div>
                    <h5>
                      <Link href="/blog/post">{post.title}</Link>
                    </h5>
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
