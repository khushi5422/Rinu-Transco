'use client'

import CountUp from 'react-countup'
import { motion } from 'framer-motion'
import styles from '@/styles/About/IndustrialStats.module.css'

const stats = [
  {
    number: 15,
    suffix: '+',
    label: 'Years Experience',
  },
  {
    number: 500,
    suffix: '+',
    label: 'Projects Delivered',
  },
  {
    number: 100,
    suffix: '%',
    label: 'Quality Focus',
  },
  {
    number: 24,
    suffix: '/7',
    label: 'Support Available',
  },
]

export default function AboutStats() {
  return (
    <section className={styles.statsSection}>

      <div className="container">

        <div className="row g-4">

          {stats.map((item, index) => (

            <div
              key={index}
              className="col-md-6 col-lg-3"
            >

              <motion.div
                className={styles.statCard}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{
                  duration: 0.8,
                  delay: index * 0.1,
                }}
              >

                <h2 className={styles.number}>

                  <CountUp
                    end={item.number}
                    duration={2}
                    enableScrollSpy
                    scrollSpyOnce
                  />

                  {item.suffix}

                </h2>

                <p className={styles.label}>
                  {item.label}
                </p>

              </motion.div>

            </div>

          ))}

        </div>

      </div>

    </section>
  )
}