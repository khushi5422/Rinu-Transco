import Link from 'next/link'
import Image from 'next/image'
import styles from '@/styles/footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footerArea}>

      <div className="container">

        <div className="row gy-5">

          {/* COMPANY INFO */}
          <div className="col-lg-4">
            <Image
              src="/logo.png"
              alt="Rinu Transco"
              width={180}
            height={80}
              className={styles.footerLogo}
              priority
            />

            <p className={styles.footerText}>
              Leading manufacturer of transformer breathers
              delivering reliable moisture protection solutions
              for power and electrical industries.
            </p>

          </div>

          {/* QUICK LINKS */}
          <div className="col-lg-2 col-md-6">

            <h5 className={styles.footerTitle}>
              Quick Links
            </h5>

            <ul className={styles.footerList}>

              <li>
                <Link href="/">Home</Link>
              </li>

              <li>
                <Link href="/about">About</Link>
              </li>

              <li>
                <Link href="/products">Products</Link>
              </li>

              <li>
                <Link href="/gallery">Gallery</Link>
              </li>

              <li>
                <Link href="/contact">Contact</Link>
              </li>

            </ul>

          </div>

          {/* PRODUCTS */}
          <div className="col-lg-3 col-md-6">

            <h5 className={styles.footerTitle}>
              Products
            </h5>

            <ul className={styles.footerList}>
              <li>Silica Gel Breathers</li>
              <li>Metal View Breathers</li>
              <li>Transformer Accessories</li>
            </ul>

          </div>

          {/* CONTACT */}
          <div className="col-lg-3">

            <h5 className={styles.footerTitle}>
              Contact
            </h5>

            <p className={styles.footerText}>
              2, Chirag Estate, B/h.Reva Bhai Estate, Sureliya Estate Road, Amraiwadi, Ahmedabad-380026. GUJARAT - INDIA
            </p>

            <p className={styles.footerText}>
              rinutransco@gmail.com
            </p>

            <p className={styles.footerText}>
              +91 97379 87812
              +91 98796 11726
            </p>

          </div>

        </div>

        {/* COPYRIGHT */}
        <div className={styles.footerBottom}>
          © 2026 Rinu Transco. All Rights Reserved.
        </div>

      </div>

    </footer>
  )
}