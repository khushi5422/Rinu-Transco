'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useEffect } from 'react'
import styles from '@/styles/navbar.module.css'
import InquiryPanel from '@/components/InquiryPanel'
import { useState } from 'react'

export default function Navbar() {

  const [openInquiry, setOpenInquiry] = useState(false)

  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {

    const handleScroll = () => {

      if (window.scrollY > 40) {
        setScrolled(true)
      }
      else {
        setScrolled(false)
      }

    }

    window.addEventListener(
      'scroll',
      handleScroll
    )

    return () => {
      window.removeEventListener(
        'scroll',
        handleScroll
      )
    }

  }, [])

  return (
    <nav
      className={`
    navbar
    navbar-expand-lg
    fixed-top
    ${styles.customNavbar}
    ${scrolled ? styles.scrolled : ''}
  `}
    >
      <div className="container">

        {/* LOGO */}
        <Link href="/" className="navbar-brand">
          <Image
            src="/logo.png"
            alt="Rinu Transco"
            width={180}
            height={60}
            className={styles.logo}
            priority
          />
        </Link>

        {/* MOBILE TOGGLE */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarContent"
          aria-controls="navbarContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* NAVBAR LINKS */}
        <div className="collapse navbar-collapse" id="navbarContent">

          <ul className="navbar-nav ms-auto align-items-lg-center">

            <li className="nav-item">
              <Link href="/" className={`nav-link ${styles.navLink}`}>
                Home
              </Link>
            </li>

            <li className="nav-item">
              <Link href="/about" className={`nav-link ${styles.navLink}`}>
                About
              </Link>
            </li>

            <li className="nav-item">
              <Link href="/products" className={`nav-link ${styles.navLink}`}>
                Products
              </Link>
            </li>

            {/* <li className={`nav-item dropdown ${styles.navItem}`}>

              <a
                className={`nav-link dropdown-toggle ${styles.navLink}`}
                href="/products"
                role="button"
                data-bs-toggle="dropdown"
              >
                Products
              </a>

              <ul className={`dropdown-menu ${styles.dropdownMenu}`}>

                <li>
                  <a
                    className={`dropdown-item ${styles.dropdownItem}`}
                    href="/products"
                  >
                    Clear View Type
                  </a>
                </li>

                <li>
                  <a
                    className={`dropdown-item ${styles.dropdownItem}`}
                    href="/products"
                  >
                    Metal Type
                  </a>
                </li>

                <li>
                  <a
                    className={`dropdown-item ${styles.dropdownItem}`}
                    href="/products"
                  >
                    Special Type
                  </a>
                </li>

                <li>
                  <a
                    className={`dropdown-item ${styles.dropdownItem}`}
                    href="/products"
                  >
                    Radiator Valve
                  </a>
                </li>

              </ul>

            </li> */}

            {/* <li className="nav-item">
              <Link href="/gallery" className={`nav-link ${styles.navLink}`}>
                Gallery
              </Link>
            </li> */}

            <li className="nav-item">
              <Link href="/contact" className={`nav-link ${styles.navLink}`}>
                Contact
              </Link>
            </li>

            {/* CTA BUTTON */}
            <li className="nav-item ms-lg-3 mt-3 mt-lg-0">
              <button
                className={styles.quoteBtn}
                onClick={() => setOpenInquiry(true)}
              >
                Get Quote
              </button>
              <InquiryPanel
                isOpen={openInquiry}
                onClose={() => setOpenInquiry(false)}
              />
            </li>

          </ul>

        </div>

      </div>
    </nav>
  )
}