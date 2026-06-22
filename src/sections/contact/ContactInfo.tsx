'use client'

import { motion } from 'framer-motion'

import styles from '@/styles/Contact/ContactInfo.module.css'

const info = [

  {
    icon: 'ri-map-pin-line',
    title: 'Office Address',
    text:
      '2, Chirag Estate, B/h.Reva Bhai Estate, Sureliya Estate Road, Amraiwadi, Ahmedabad-380026. GUJARAT - INDIA',
  },

  {
    icon: 'ri-phone-line',
    title: 'Call Us',
    text:
      '+91 97379 87812',
  },

  {
    icon: 'ri-mail-line',
    title: 'Email Address',
    text:
      'rinutransco@gmail.com',
  },

]

export default function ContactInfo() {

  return (

    <section className={styles.infoSection}>

      <div className="container">

        <div className="row gy-4">

          {info.map((item, index) => (

            <div
              className="col-lg-4"
              key={index}
            >

              <motion.div
                className={styles.infoCard}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                viewport={{
                  once: true,
                  amount: 0.35
                }}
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

      </div>

    </section>

  )
}