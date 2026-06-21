'use client'

import CountUp from 'react-countup'

import { motion } from 'framer-motion'

import styles from '@/styles/About/IndustrialStats.module.css'

const stats = [

  {
    number: 15,
    suffix: '+',
    title: 'Years Experience',
  },

  {
    number: 500,
    suffix: '+',
    title: 'Projects Delivered',
  },

  {
    number: 100,
    suffix: '%',
    title: 'Quality Focus',
  },

  {
    number: 24,
    suffix: '/7',
    title: 'Support Available',
  },

]

export default function IndustrialStats() {

  return (

    <section className={styles.statsSection}>

      <div className="container">

        <div className="row gy-4">

          {stats.map((item, index) => (

            <div
              className="col-lg-3 col-md-6"
              key={index}
            >

              <motion.div
                className={styles.statCard}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                viewport={{ once: true }}
              >

                <h2 className={styles.statNumber}>

                  <CountUp
                    end={item.number}
                    duration={2.5}
                  />

                  {item.suffix}

                </h2>

                <p className={styles.statTitle}>
                  {item.title}
                </p>

              </motion.div>

            </div>

          ))}

        </div>

      </div>

    </section>

  )
}