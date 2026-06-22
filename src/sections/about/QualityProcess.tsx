'use client'

import { motion } from 'framer-motion'

import styles from '@/styles/About/QualityProcess.module.css'

const process = [

  {
    number: '01',
    title: 'Raw Material Selection',
    description:
      'Carefully sourced industrial-grade materials ensuring durability and performance.',
  },

  {
    number: '02',
    title: 'Precision Manufacturing',
    description:
      'Advanced manufacturing process with strict engineering standards.',
  },

  {
    number: '03',
    title: 'Quality Inspection',
    description:
      'Each product undergoes detailed testing and quality verification.',
  },

  {
    number: '04',
    title: 'Safe Delivery',
    description:
      'Secure packaging and reliable dispatch for industrial applications.',
  },

]

export default function QualityProcess() {

  return (

    <section className={styles.processSection}>

      <div className="container">

        {/* HEADER */}
        <div className={styles.sectionHeader}>

          <span className={styles.topTag}>
            Manufacturing Process
          </span>

          <h2 className={styles.sectionTitle}>
            Quality Focused
            Manufacturing Workflow
          </h2>

        </div>

        {/* PROCESS */}
        <div className={styles.timeline}>

          {process.map((item, index) => (

            <motion.div
              key={index}
              className={styles.processCard}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: index * 0.15,
              }}
              viewport={{
                once: true,
                amount: 0.35
              }}
            >

              <div className={styles.numberBox}>
                {item.number}
              </div>

              <div>

                <h3 className={styles.cardTitle}>
                  {item.title}
                </h3>

                <p className={styles.cardText}>
                  {item.description}
                </p>

              </div>

            </motion.div>

          ))}

        </div>

      </div>

    </section>

  )
}