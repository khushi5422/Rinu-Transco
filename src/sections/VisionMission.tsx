'use client'

import { motion } from 'framer-motion'

import styles from '@/styles/Home/VisionMission.module.css'

const data = [

  {
    title: 'Our Vision',
    icon: 'ri-eye-line',
    description:
      'To become a trusted global manufacturer of transformer protection solutions through innovation, quality, and engineering excellence.',
  },

  {
    title: 'Our Mission',
    icon: 'ri-flag-line',
    description:
      'To deliver durable and high-performance transformer breathers that ensure operational reliability and customer satisfaction.',
  },

]

export default function VisionMission() {

  return (
    <section className={styles.vmSection}>

      <div className="container">

        <div className={styles.sectionHeader}>

          <span className={styles.topTag}>
            Vision & Mission
          </span>

          <h2 className={styles.sectionTitle}>
            Driven By Quality,
            Innovation & Reliability
          </h2>

        </div>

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
                transition={{ duration: 0.6, delay: index * 0.2 }}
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