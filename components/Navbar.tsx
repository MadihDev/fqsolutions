'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useEffect } from 'react';

export default function Navbar() {
  useEffect(() => {
    // Handle navbar scroll effect
    const handleScroll = () => {
      const navbar = document.querySelector('.navbar');
      if (window.scrollY > 300) {
        navbar?.classList.add('nav-scroll');
      } else {
        navbar?.classList.remove('nav-scroll');
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <nav className="navbar navbar-expand-lg">
        <div className="container align-items-center">
          {/* Logo */}
          <Link className="logo w-100px" href="/">
            <Image src="/assets/imgs/logo-light.svg" alt="Mivon Logo" width={100} height={40} />
          </Link>

          {/* Mobile Toggle Button */}
          <button 
            className="navbar-toggler" 
            type="button" 
            data-toggle="collapse" 
            data-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent" 
            aria-expanded="false" 
            aria-label="Toggle navigation"
          >
            <span className="icon-bar">
              <i className="fas fa-bars"></i>
            </span>
          </button>

          {/* Navbar Links */}
          <div className="collapse navbar-collapse justify-content-center" id="navbarSupportedContent">
            <ul className="navbar-nav">
              <li className="nav-item">
                <Link className="nav-link" href="/">
                  <span className="rolling-text">Home</span>
                </Link>
              </li>
              <li className="nav-item dropdown">
                <a
                  className="nav-link dropdown-toggle"
                  data-toggle="dropdown"
                  href="#"
                  role="button"
                  aria-haspopup="true"
                  aria-expanded="false"
                >
                  <span className="rolling-text">Pages</span>
                </a>
                <ul className="dropdown-menu">
                  <li>
                    <Link className="dropdown-item" href="/about">About Us</Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" href="/services">Services</Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" href="/team">Our Team</Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" href="/pricing">Pricing</Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" href="/faqs">FAQs</Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" href="/contact">Contact Us</Link>
                  </li>
                </ul>
              </li>
              <li className="nav-item dropdown">
                <a
                  className="nav-link dropdown-toggle"
                  data-toggle="dropdown"
                  href="#"
                  role="button"
                  aria-haspopup="true"
                  aria-expanded="false"
                >
                  <span className="rolling-text">Portfolio</span>
                </a>
                <ul className="dropdown-menu">
                  <li>
                    <Link className="dropdown-item" href="/portfolio">Portfolio Cards</Link>
                  </li>
                </ul>
              </li>
              <li className="nav-item dropdown">
                <a
                  className="nav-link dropdown-toggle"
                  data-toggle="dropdown"
                  href="#"
                  role="button"
                  aria-haspopup="true"
                  aria-expanded="false"
                >
                  <span className="rolling-text">Blog</span>
                </a>
                <ul className="dropdown-menu">
                  <li>
                    <Link className="dropdown-item" href="/blog">Blog</Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" href="/blog/post">Blog Details</Link>
                  </li>
                </ul>
              </li>
              <li className="nav-item">
                <Link className="nav-link" href="/contact">
                  <span className="rolling-text">Contact Us</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Dark Mode Toggle */}
          <div className="dark-mode-icon">
            <button type="button" className="theme-icon">
              <i aria-hidden="true" className="pe-7s-moon moon" title="Toggle between dark and light mode"></i>
              <i aria-hidden="true" className="pe-7s-sun sun" title="Toggle between dark and light mode"></i>
            </button>
          </div>
        </div>
      </nav>

      <style jsx>{`
        .navbar {
          display: block !important;
          visibility: visible !important;
          opacity: 1 !important;
        }
      `}</style>
    </>
  );
}
