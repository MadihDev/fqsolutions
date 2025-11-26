import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';

export const metadata = {
  title: 'Blog Post - Mivon Agency',
  description: 'Read our latest blog post',
};

export default function BlogPost({ params }: { params: { slug: string } }) {
  // In production, this would fetch data from CMS based on slug
  const post = {
    title: 'The top Digital Marketing strategies for business growth',
    category: 'Design',
    author: 'Ethan Richards',
    date: '29 August 2024',
    image: '/assets/imgs/blog/1.webp',
    content: `
      <p>Digital marketing has become an essential component of modern business growth. In this comprehensive guide, we'll explore the most effective strategies that can help your business reach new heights.</p>
      
      <h3>Understanding Your Audience</h3>
      <p>The foundation of any successful marketing strategy is understanding your target audience. This involves researching demographics, behaviors, preferences, and pain points.</p>
      
      <h3>Content Marketing</h3>
      <p>Creating valuable, relevant content is crucial for attracting and retaining customers. This includes blog posts, videos, infographics, and social media content.</p>
      
      <h3>SEO Optimization</h3>
      <p>Search engine optimization ensures your content is discoverable by people searching for solutions you provide. Focus on keyword research, quality content, and technical SEO.</p>
      
      <h3>Social Media Marketing</h3>
      <p>Leverage social platforms to build relationships with your audience, share valuable content, and drive traffic to your website.</p>
      
      <h3>Email Marketing</h3>
      <p>Build and nurture your email list with personalized campaigns that provide value and drive conversions.</p>
    `
  };

  return (
    <>
      <Navbar />
      
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <main className="o-hidden">
            
            {/* Blog Header */}
            <header className="pg-hero">
              <div className="container">
                <div className="row mb-80px">
                  <div className="col-lg-2">
                    <div className="pt-15px">
                      <span className="butn-bord-sm mb-15px">{post.category}</span>
                    </div>
                  </div>
                  <div className="col-lg-10">
                    <div>
                      <h1 className="fs-60">{post.title}</h1>
                      <div className="info mt-30px d-flex align-items-center">
                        <span className="opacity-6 mr-30px">By: {post.author}</span>
                        <span className="opacity-6">{post.date}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </header>

            {/* Featured Image */}
            <section className="pt-0">
              <div className="container">
                <div className="row">
                  <div className="col-12">
                    <div className="fit-img border-radius-30px o-hidden mb-80px">
                      <img src={post.image} alt={post.title} />
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Blog Content */}
            <section className="pt-0 pb-80px">
              <div className="container">
                <div className="row justify-content-center">
                  <div className="col-lg-8">
                    <div 
                      className="blog-content fs-18"
                      dangerouslySetInnerHTML={{ __html: post.content }}
                    />
                    
                    {/* Tags & Share */}
                    <div className="share-info mt-80px pt-50px border-top border-color-transparent-white-light">
                      <div className="row align-items-center">
                        <div className="col-md-6">
                          <div className="tags">
                            <a href="#">Marketing</a>
                            <a href="#">Business</a>
                            <a href="#">Growth</a>
                          </div>
                        </div>
                        <div className="col-md-6">
                          <div className="social-icon-circle text-align-right">
                            <a href="#"><i className="fab fa-facebook-f"></i></a>
                            <a href="#"><i className="fab fa-twitter"></i></a>
                            <a href="#"><i className="fab fa-linkedin-in"></i></a>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Navigation */}
                    <div className="row mt-80px">
                      <div className="col-12">
                        <div className="d-flex align-items-center justify-content-between">
                          <Link href="/blog" className="butn-bord-sm">
                            <i className="fas fa-arrow-left mr-10px"></i> Back to Blog
                          </Link>
                          <Link href="/contact" className="butn-bord-sm">
                            Get in Touch <i className="fas fa-arrow-right ml-10px"></i>
                          </Link>
                        </div>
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
