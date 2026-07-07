'use client'

import { motion } from 'framer-motion'

import styles from '@/styles/Contact/ContactHero.module.css'

export default function ContactHero() {

  return (

    <section className={styles.heroSection}>

      {/* GRADIENT GLOW */}
      <div className={styles.glow}></div>

      <div className="container">

        <div className="row align-items-center gy-5">

          {/* LEFT CONTENT */}
          <div className="col-lg-7">

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >

              <span className={styles.topTag}>
                Contact Rinu Transco
              </span>

              <h1 className={styles.heroTitle}>
                Let’s Build Reliable
                Transformer Protection
                Solutions Together
              </h1>

              <p className={styles.heroText}>
                Connect with our team for transformer
                breather inquiries, industrial solutions,
                quotations, and technical support tailored
                to your requirements.
              </p>

              {/* BUTTONS */}
              <div className={styles.buttonGroup}>

                <a
                  href="#contact-form"
                  className={styles.primaryBtn}
                >
                  Send Inquiry
                </a>

                <a
                  href="tel:+919876543210"
                  className={styles.secondaryBtn}
                >
                  Call Now
                </a>

              </div>

            </motion.div>

          </div>

          {/* RIGHT SIDE */}
          <div className="col-lg-5">

            <motion.div
              className={styles.rightWrapper}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
            >

              {/* CARD 1 */}
              <div className={styles.infoCard}>

                <div className={styles.cardIcon}>
                  <i className="ri-phone-line"></i>
                </div>

                <div>

                  <span>Call Us</span>

                  <h4>+91 98796 11726</h4>

                </div>

              </div>

              {/* CARD 2 */}
              <div className={styles.infoCard}>

                <div className={styles.cardIcon}>
                  <i className="ri-mail-line"></i>
                </div>

                <div>

                  <span>Email Address</span>

                  <h4>rinutransco@gmail.com</h4>

                </div>

              </div>

              {/* CARD 3 */}
              <div className={styles.infoCard}>

                <div className={styles.cardIcon}>
                  <i className="ri-map-pin-line"></i>
                </div>

                <div>

                  <span>Location</span>

                  <h4>Ahmedabad, Gujarat</h4>

                </div>

              </div>

              {/* STATS */}
              <div className={styles.statsBox}>

                <div>

                  <h3>15+</h3>

                  <p>
                    Years Experience
                  </p>

                </div>

                <div>

                  <h3>500+</h3>

                  <p>
                    Projects Delivered
                  </p>

                </div>

              </div>

            </motion.div>

          </div>

        </div>

      </div>

      {/* WAVE */}
      <div className={styles.wave}></div>

    </section>

  )
}
