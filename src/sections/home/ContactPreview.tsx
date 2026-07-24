'use client'

import { motion } from 'framer-motion'

import styles from '@/styles/Home/ContactPreview.module.css'

const contactData = [

  {
    icon: 'ri-map-pin-line',
    title: 'Location',
    text: '2, Chirag Estate, B/h.Reva Bhai Estate, Sureliya Estate Road, Amraiwadi, Ahmedabad-380026. GUJARAT - INDIA',
  },

  {
    icon: 'ri-phone-line',
    title: 'Phone',
    text: '+91 97379 87812  +91 98796 11726',
  },

  {
    icon: 'ri-mail-line',
    title: 'Email',
    text: 'rinutransco@gmail.com',
  },

]

export default function ContactPreview() {

  return (
    <section className={styles.contactSection}>

      <div className="container">

        {/* TITLE */}
        <div className={styles.sectionHeader}>

          <span className={styles.topTag}>
            Contact Us
          </span>

          <h2 className={styles.sectionTitle}>
            Let’s Connect With
            Our Team
          </h2>

        </div>

        {/* CONTACT CARDS */}
        <div className="row gy-4">

          {contactData.map((item, index) => (

            <div
              className="col-lg-4 col-md-6"
              key={index}
            >

              <motion.div
                className={styles.contactCard}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                viewport={{
                  once: true,
                  amount: 0.35
                }}
                whileHover={{ y: -8 }}
              >

                <div className={styles.iconBox}>
                  <i className={item.icon}></i>
                </div>

                <h3 className={styles.cardTitle}>
                  {item.title}
                </h3>

                <p className={styles.cardText}>
                  {item.text}
                </p>

              </motion.div>

            </div>

          ))}

        </div>

        {/* BUTTON */}
        <div className={styles.buttonWrapper}>

          <a
            href="/contact"
            className={styles.contactBtn}
          >
            Send Inquiry
          </a>

        </div>

      </div>

    </section>
  )
}