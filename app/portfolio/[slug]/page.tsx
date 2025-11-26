import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';

// This would come from a CMS or database in production
const getProjectBySlug = (slug: string) => {
  const projects = {
    'gary-nevilles': {
      title: "Gary Neville's",
      category: 'Branding',
      client: 'Gary Neville',
      year: '2024',
      description: 'A comprehensive branding project that captures the essence of innovation and creativity.',
      image: '/assets/imgs/works/2/1.webp',
      images: [
        '/assets/imgs/works/2/1.webp',
        '/assets/imgs/works/2/2.webp',
      ]
    },
    'visual-narratives': {
      title: 'Visual Narratives',
      category: 'UI-UX',
      client: 'Creative Studio',
      year: '2024',
      description: 'Crafting compelling visual stories through intuitive user interface design.',
      image: '/assets/imgs/works/2/11.webp',
      images: ['/assets/imgs/works/2/11.webp']
    },
    'consultancy-inspiring': {
      title: 'Consultancy Inspiring',
      category: 'Development',
      client: 'Tech Innovators',
      year: '2024',
      description: 'Developing cutting-edge solutions for modern business challenges.',
      image: '/assets/imgs/works/2/9.webp',
      images: ['/assets/imgs/works/2/9.webp']
    },
    'furniture-designed': {
      title: 'Furniture Designed',
      category: 'Marketing',
      client: 'Design House',
      year: '2024',
      description: 'Marketing campaign for contemporary furniture designs.',
      image: '/assets/imgs/works/2/4.webp',
      images: ['/assets/imgs/works/2/4.webp']
    },
    'creative-solutions': {
      title: 'Creative Solutions',
      category: 'Marketing',
      client: 'Brand Agency',
      year: '2024',
      description: 'Innovative marketing strategies for growing brands.',
      image: '/assets/imgs/works/2/3.jpg',
      images: ['/assets/imgs/works/2/3.jpg']
    }
  };

  return projects[slug as keyof typeof projects] || projects['gary-nevilles'];
};

export default function ProjectDetails({ params }: { params: { slug: string } }) {
  const project = getProjectBySlug(params.slug);

  return (
    <>
      <Navbar />
      
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <main className="o-hidden">
            
            {/* Project Header */}
            <header className="pg-hero">
              <div className="container">
                <div className="row">
                  <div className="col-lg-2">
                    <div className="pt-15px">
                      <span className="butn-bord-sm mb-15px">{project.category}</span>
                    </div>
                  </div>
                  <div className="col-lg-10">
                    <div>
                      <h1 className="fs-80 text-uppercase">{project.title}</h1>
                      <p className="fs-18 mt-30px opacity-7">{project.description}</p>
                    </div>
                  </div>
                </div>
              </div>
            </header>

            {/* Project Details */}
            <section className="pt-80px pb-80px">
              <div className="container">
                <div className="row mb-80px">
                  <div className="col-lg-3 col-md-6">
                    <div className="mb-30px">
                      <h6 className="fs-14 text-uppercase mb-10px opacity-7">Client</h6>
                      <p className="fs-18">{project.client}</p>
                    </div>
                  </div>
                  <div className="col-lg-3 col-md-6">
                    <div className="mb-30px">
                      <h6 className="fs-14 text-uppercase mb-10px opacity-7">Year</h6>
                      <p className="fs-18">{project.year}</p>
                    </div>
                  </div>
                  <div className="col-lg-3 col-md-6">
                    <div className="mb-30px">
                      <h6 className="fs-14 text-uppercase mb-10px opacity-7">Category</h6>
                      <p className="fs-18">{project.category}</p>
                    </div>
                  </div>
                  <div className="col-lg-3 col-md-6">
                    <div className="mb-30px">
                      <h6 className="fs-14 text-uppercase mb-10px opacity-7">Share</h6>
                      <div className="social-icon-circle">
                        <a href="#"><i className="fab fa-facebook-f"></i></a>
                        <a href="#"><i className="fab fa-twitter"></i></a>
                        <a href="#"><i className="fab fa-linkedin-in"></i></a>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Project Images */}
                <div className="row">
                  {project.images.map((image, index) => (
                    <div key={index} className="col-12 mb-30px">
                      <div className="fit-img border-radius-30px o-hidden">
                        <img src={image} alt={`${project.title} - Image ${index + 1}`} />
                      </div>
                    </div>
                  ))}
                </div>

                {/* Navigation */}
                <div className="row mt-80px">
                  <div className="col-12">
                    <div className="d-flex align-items-center justify-content-between">
                      <Link href="/portfolio" className="butn-bord-sm">
                        <i className="fas fa-arrow-left mr-10px"></i> Back to Portfolio
                      </Link>
                      <Link href="/contact" className="butn-bord-sm">
                        Start a Project <i className="fas fa-arrow-right ml-10px"></i>
                      </Link>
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
