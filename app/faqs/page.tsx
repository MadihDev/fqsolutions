'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useState } from 'react';

export default function FAQs() {
  const [activeIndex, setActiveIndex] = useState(0);

  const faqs = [
    {
      id: 1,
      question: "Why's Mivon instead of full-time designer?",
      answer: "How quick is quick? For most design, we're talking 2-3 business days. We balance speed with quality, ensuring you get top-notch design swiftly."
    },
    {
      id: 2,
      question: 'Speed of design delivery?',
      answer: "How quick is quick? For most design, we're talking 2-3 business days. We balance speed with quality, ensuring you get top-notch design swiftly."
    },
    {
      id: 3,
      question: "What's the Mivon progress like?",
      answer: "How quick is quick? For most design, we're talking 2-3 business days. We balance speed with quality, ensuring you get top-notch design swiftly."
    },
    {
      id: 4,
      question: 'How to request a design?',
      answer: "How quick is quick? For most design, we're talking 2-3 business days. We balance speed with quality, ensuring you get top-notch design swiftly."
    },
    {
      id: 5,
      question: 'In which program do you create designs?',
      answer: "How quick is quick? For most design, we're talking 2-3 business days. We balance speed with quality, ensuring you get top-notch design swiftly."
    },
  ];

  const toggleAccordion = (index: number) => {
    setActiveIndex(activeIndex === index ? -1 : index);
  };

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
                      <span className="butn-bord-sm mb-15px">FAQS</span>
                    </div>
                  </div>
                  <div className="col-lg-10">
                    <div>
                      <h1 className="fs-80">Ask & Question.</h1>
                    </div>
                  </div>
                </div>
              </div>
              <div className="container-xxl">
                <div className="o-hidden border-radius-100px h-700px">
                  <div className="bg-img background-position-center h-800px"
                    style={{ backgroundImage: 'url(/assets/imgs/intro/h7.png)' }}>
                  </div>
                </div>
              </div>
            </header>

            {/* FAQs */}
            <section className="faq-style1">
              <div className="container position-relative">
                <div className="row justify-content-center">
                  <div className="col-lg-9">
                    <div className="accordion-style2">
                      <div className="accordion wow fadeInUp slow" id="accordionExample">
                        {faqs.map((faq, index) => (
                          <div 
                            key={faq.id} 
                            className={`accordion-item ${index < faqs.length - 1 ? 'mb-20px' : ''} ${activeIndex === index ? 'active' : ''}`}
                          >
                            <div className="accordion-header" id={`heading${faq.id}`}>
                              <div 
                                className="accordion-button d-flex" 
                                type="button"
                                onClick={() => toggleAccordion(index)}
                                style={{ cursor: 'pointer' }}
                              >
                                <h6>{faq.question}</h6>
                                <div className="ml-auto arrow">
                                  <img src="/assets/imgs/arrow-crv.svg" alt="" className="w-15px" />
                                </div>
                              </div>
                            </div>
                            <div 
                              id={`collapse${faq.id}`} 
                              className={`accordion-collapse collapse ${activeIndex === index ? 'show' : ''}`}
                              aria-labelledby={`heading${faq.id}`}
                            >
                              <div className="accordion-body">
                                <p>{faq.answer}</p>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="shape-top-left w-300px opacity-5">
                  <img src="/assets/imgs/mshap3.png" alt="" />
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

            <Footer />
          </main>
        </div>
      </div>
    </>
  );
}
