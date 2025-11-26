import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';

export const metadata = {
  title: 'Portfolio - Mivon Agency',
  description: 'Explore our featured works and creative projects',
};

export default function Portfolio() {
  const projects = [
    {
      id: 1,
      title: "Gary Neville's",
      category: 'Branding',
      image: '/assets/imgs/works/2/1.webp',
      slug: 'gary-nevilles'
    },
    {
      id: 2,
      title: 'Visual Narratives',
      category: 'UI-UX',
      image: '/assets/imgs/works/2/11.webp',
      slug: 'visual-narratives'
    },
    {
      id: 3,
      title: 'Consultancy inspiring',
      category: 'Development',
      image: '/assets/imgs/works/2/9.webp',
      slug: 'consultancy-inspiring'
    },
    {
      id: 4,
      title: 'Furniture designed',
      category: 'Marketing',
      image: '/assets/imgs/works/2/4.webp',
      slug: 'furniture-designed'
    },
    {
      id: 5,
      title: 'Creative Solutions',
      category: 'Marketing',
      image: '/assets/imgs/works/2/3.jpg',
      slug: 'creative-solutions'
    }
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
                <div className="row">
                  <div className="col-lg-2">
                    <div className="pt-15px">
                      <span className="butn-bord-sm mb-15px">Portfolio</span>
                    </div>
                  </div>
                  <div className="col-lg-10">
                    <div>
                      <h1 className="fs-80 text-uppercase">
                        <span className="opacity-7 d-inline">Reach our</span> <br /> 
                        featured works
                      </h1>
                    </div>
                  </div>
                </div>
              </div>
            </header>

            {/* Portfolio Cards */}
            <section className="portfolio-style3">
              <div className="container">
                <div className="cardStacking">
                  <div className="cardStacking__cards">
                    
                    {projects.map((project, index) => (
                      <div 
                        key={project.id} 
                        className={`stackCard ${index < projects.length - 2 ? 'mb-20px' : ''}`}
                      >
                        <div className="item fit-img h-600px border-radius-30px o-hidden position-relative">
                          <img src={project.image} alt={project.title} />
                          <div className="tags">
                            <span>{project.category}</span>
                          </div>
                          <div className="text w-100 text-align-center">
                            <h2>
                              <Link href={`/portfolio/${project.slug}`}>
                                {project.title}
                              </Link>
                            </h2>
                          </div>
                        </div>
                      </div>
                    ))}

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
