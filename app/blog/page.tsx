import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';

export const metadata = {
  title: 'Blog - Mivon Agency',
  description: 'Modern design create timeless brand identities',
};

export default function Blog() {
  const blogPosts = [
    {
      id: 1,
      title: 'The top Digital Marketing strategies for business growth',
      category: 'Design',
      author: 'Ethan Richards',
      date: '29',
      month: 'AUGUST',
      image: '/assets/imgs/blog/1.webp',
      slug: 'digital-marketing-strategies'
    },
    {
      id: 2,
      title: 'From Concept to Launch: The Journey of a Successful Website',
      category: 'Design',
      author: 'Ethan Richards',
      date: '29',
      month: 'AUGUST',
      image: '/assets/imgs/blog/2.webp',
      slug: 'concept-to-launch'
    },
    {
      id: 3,
      title: 'Navigating the Complexities of Digital Marketing in the Tech Industry',
      category: 'Design',
      author: 'Ethan Richards',
      date: '29',
      month: 'AUGUST',
      image: '/assets/imgs/blog/3.webp',
      slug: 'digital-marketing-tech'
    },
    {
      id: 4,
      title: 'Understanding User Experience: What Makes a Website Great?',
      category: 'Design',
      author: 'Ethan Richards',
      date: '29',
      month: 'AUGUST',
      image: '/assets/imgs/blog/4.webp',
      slug: 'user-experience'
    }
  ];

  const latestPosts = [
    { title: 'ways to quickly increase traffic to your website', category: 'Web Design', date: '14 / sep', image: '/assets/imgs/blog/b1.png' },
    { title: 'breaking the rules: using sqlite to demo web', category: 'Web Design', date: '14 / sep', image: '/assets/imgs/blog/b2.png' },
    { title: 'building better ui designs with layout grids', category: 'Web Design', date: '14 / sep', image: '/assets/imgs/blog/b3.png' },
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
                      <span className="butn-bord-sm mb-15px">Our Blogs</span>
                    </div>
                  </div>
                  <div className="col-lg-10">
                    <div>
                      <h1 className="fs-80">Modern design create timeless brand identities.</h1>
                    </div>
                  </div>
                </div>
              </div>
            </header>

            {/* Blog Posts */}
            <section className="pb-50px">
              <div className="container">
                <div className="row md-marg">
                  <div className="col-lg-8">
                    <div className="blog-style1 no-filter">
                      {blogPosts.map((post) => (
                        <div key={post.id} className="item mb-80px">
                          <div className="fit-img h-450px border-radius-15px o-hidden">
                            <img src={post.image} alt={post.title} />
                            <Link href={`/blog/${post.slug}`} className="date-show">
                              <div><span>{post.date}</span>{post.month}</div>
                            </Link>
                          </div>
                          <div className="text">
                            <div className="info fw-300 mb-15px d-flex align-items-center">
                              <div className="sm-title-dote mr-30px">
                                <span className="opacity-6">{post.category}</span>
                              </div>
                              <div>
                                <span className="fs-14 opacity-6">By : {post.author}</span>
                              </div>
                            </div>
                            <h5>
                              <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                            </h5>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  {/* Sidebar */}
                  <div className="col-lg-4">
                    <div className="sidebar">
                      <div className="widget">
                        <h6 className="title-widget">Search Here</h6>
                        <div className="search-box">
                          <input type="text" name="search-post" placeholder="Search" />
                          <span className="icon pe-7s-search"></span>
                        </div>
                      </div>
                      
                      <div className="widget catogry">
                        <h6 className="title-widget">Categories</h6>
                        <ul className="rest">
                          <li>
                            <span><Link href="/blog">Business</Link></span>
                            <span className="ml-auto">33</span>
                          </li>
                          <li>
                            <span><Link href="/blog">Lifestyle</Link></span>
                            <span className="ml-auto">05</span>
                          </li>
                          <li>
                            <span><Link href="/blog">Creative</Link></span>
                            <span className="ml-auto">28</span>
                          </li>
                          <li>
                            <span><Link href="/blog">WordPress</Link></span>
                            <span className="ml-auto">17</span>
                          </li>
                          <li>
                            <span><Link href="/blog">Design</Link></span>
                            <span className="ml-auto">45</span>
                          </li>
                        </ul>
                      </div>
                      
                      <div className="widget last-post-thum">
                        <h6 className="title-widget">latest Posts</h6>
                        {latestPosts.map((post, index) => (
                          <div key={index} className="item d-flex align-items-center">
                            <div>
                              <div className="img">
                                <Link href="/blog/post">
                                  <img src={post.image} alt={post.title} />
                                  <span className="date">
                                    <span>{post.date}</span>
                                  </span>
                                </Link>
                              </div>
                            </div>
                            <div className="cont">
                              <span className="tag"><Link href="#0">{post.category}</Link></span>
                              <h6><Link href="/blog/post">{post.title}</Link></h6>
                            </div>
                          </div>
                        ))}
                      </div>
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
