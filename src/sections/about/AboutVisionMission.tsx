'use client'

import { motion } from 'framer-motion'

import styles from '@/styles/About/AboutVisionMission.module.css'

const data = [

  {
    title: 'Our Vision',

    icon: 'ri-eye-line',

    description:
      'To become a trusted leader in transformer protection solutions through innovation, quality manufacturing, and reliable industrial performance.',
  },

  {
    title: 'Our Mission',

    icon: 'ri-flag-line',

    description:
      'Deliver high-quality transformer breathers and industrial products that ensure operational safety, efficiency, and long-term reliability.',
  },

]

export default function AboutVisionMission() {

  return (

    <section className={styles.vmSection}>

      <div className="container">

        {/* HEADER */}
        <div className={styles.sectionHeader}>

          <span className={styles.topTag}>
            Vision & Mission
          </span>

          <h2 className={styles.sectionTitle}>
            Building Industrial Trust
            Through Innovation
          </h2>

        </div>

        {/* CARDS */}
        <div className="row gy-4">

          {data.map((item, index) => (

            <div
              className="col-lg-6"
              key={index}
            >

              <motion.div
                className={styles.vmCard}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.2,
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
                  {item.description}
                </p>

              </motion.div>

            </div>

          ))}

        </div>

      </div>

    </section>

  )
}