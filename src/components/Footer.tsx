import Link from 'next/link'

import {
  FaWhatsapp,
  FaInstagram,
  FaLinkedin,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
} from 'react-icons/fa'

import styles from '@/styles/footer.module.css'

export default function Footer() {

  return (

    <footer className={styles.footer}>

      <div className="container">

        <div className="row gy-5">

          {/* COMPANY */}

          <div className="col-lg-4">

            <div className={styles.logoWrap}>

              <img
                src="/logo.png"
                alt="Rinu Transco"
                className={styles.logo}
              />

            </div>

            <p className={styles.about}>

              Rinu Transco is leading manufacturer of transformer breathers delivering reliable moisture protection solutions for power and electrical industries.

            </p>

            <div className={styles.socials}>

              <a href="#">
                <FaWhatsapp />
              </a>

              <a href="#">
                <FaInstagram />
              </a>

              <a href="#">
                <FaLinkedin />
              </a>

            </div>

          </div>

          {/* LINKS */}

          <div className="col-6 col-lg-2">

            <h4 className={styles.heading}>
              Quick Links
            </h4>

            <ul className={styles.links}>

              <li>
                <Link href="/">
                  Home
                </Link>
              </li>

              <li>
                <Link href="/about">
                  About
                </Link>
              </li>

              <li>
                <Link href="/products">
                  Products
                </Link>
              </li>

              <li>
                <Link href="/contact">
                  Contact
                </Link>
              </li>

            </ul>

          </div>

          {/* PRODUCTS */}

          <div className="col-6 col-lg-3">

            <h4 className={styles.heading}>
              Products
            </h4>

            <ul className={styles.links}>

              <li>
                <a href="/products">
                  Clear View Breathers
                </a>
              </li>

              <li>
                <a href="/products">
                  Silica Gel
                </a>
              </li>

              <li>
                <a href="/products">
                  Metal Type Breathers
                </a>
              </li>

              <li>
                <a href="/products">
                  Butterfly Valves
                </a>
              </li>

            </ul>

          </div>

          {/* CONTACT */}

          <div className="col-lg-3">

            <h4 className={styles.heading}>
              Contact Us
            </h4>

            <ul className={styles.contactInfo}>

              <li>

                <FaPhoneAlt />

                <span>
                  +91 97379 87812  +91 98796 11726
                </span>

              </li>

              <li>

                <FaEnvelope />

                <span>
                 rinutransco@gmail.com
                </span>

              </li>

              <li>

                <FaMapMarkerAlt />

                <span>
                  2, Chirag Estate, B/h.Reva Bhai Estate, Sureliya Estate Road, Amraiwadi, Ahmedabad-380026. GUJARAT - INDIA
                </span>

              </li>

            </ul>

          </div>

        </div>

      </div>

      {/* BOTTOM BAR */}

      <div className={styles.bottomBar}>

        <div className="container">

          <p>

            © 2026 Rinu Transco.
            All Rights Reserved.

          </p>

        </div>

      </div>

    </footer>

  )
}