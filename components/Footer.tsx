'use client';

import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="footer-style4">
      <div className="sub-bg border-radius-30px">
        <div className="container pb-80px pt-80px ontop">
          <div className="row" data-ui-animate data-delay="0.2">
            <div className="col-lg-6">
              <div className="eml">
                <h6 className="fs-14 text-uppercase opacity-7 mb-10px">
                  we would love to hear from you.
                </h6>
                <h2 className="fz-60 main-color">
                  <a href="mailto:hello@Mivon.com" className="underline">
                    hello@Mivon.com
                  </a>
                </h2>
              </div>
            </div>
          </div>
          <div className="row mt-80px">
            <div className="col-lg-3" data-ui-animate data-delay="0.3">
              <div className="logo">
                <Image src="/assets/imgs/logo-light.svg" alt="Logo" width={100} height={40} />
              </div>
            </div>
            <div className="col-lg-6" data-ui-animate data-delay="0.4">
              <div className="column">
                <h6 className="sub-title mb-30px">Social Media</h6>
                <ul className="rest">
                  <li className="hover-this cursor-pointer">
                    <a href="#0" className="hover-anim">Facebook</a>
                  </li>
                  <li className="hover-this cursor-pointer">
                    <a href="#0" className="hover-anim">Twitter</a>
                  </li>
                  <li className="hover-this cursor-pointer">
                    <a href="#0" className="hover-anim">LinkedIn</a>
                  </li>
                  <li className="hover-this cursor-pointer">
                    <a href="#0" className="hover-anim">Behance</a>
                  </li>
                </ul>
              </div>
            </div>
            <div className="col-lg-3" data-ui-animate data-delay="0.5">
              <div className="column">
                <h6 className="sub-title mb-30px">Our Office : </h6>
                <p>Besòs 1, 08174 Sant Cugat del Vallès, Barcelona</p>
                <h5 className="mt-15px">
                  <a href="tel:+245634324445" className="underline">
                    +2 456 34324 45
                  </a>
                </h5>
              </div>
            </div>
          </div>
        </div>
        <div className="container pt-30px pb-30px line-top border-color-transparent-white-light">
          <div className="row">
            <div className="col-lg-6">
              <div className="links">
                <ul className="rest d-flex">
                  <li className="mr-30px">
                    <Link href="/about">FAQ</Link>
                  </li>
                  <li className="mr-30px">
                    <Link href="/about">Careers</Link>
                  </li>
                  <li>
                    <Link href="/contact">Contact Us</Link>
                  </li>
                </ul>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="copyright d-flex">
                <div className="ml-auto">
                  <p className="fz-13">
                    © 2025 Mivon is Proudly Powered by{' '}
                    <span>
                      <a
                        href="https://themeforest.net/user/uithemez"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline"
                      >
                        Ui-ThemeZ
                      </a>
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
