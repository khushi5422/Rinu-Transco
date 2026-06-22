'use client'

import { motion } from 'framer-motion'
import styles from '@/styles/Home/WhyChooseUs.module.css'

const features = [

  {
    title: 'Premium Quality',
    description:
      'Manufactured with strict quality standards for long-lasting performance.',
    icon: 'ri-award-line',
  },

  {
    title: 'Reliable Engineering',
    description:
      'Precision designed transformer breathers for industrial applications.',
    icon: 'ri-settings-3-line',
  },

  {
    title: 'Durable Products',
    description:
      'Built using robust materials to withstand demanding environments.',
    icon: 'ri-shield-check-line',
  },

  {
    title: 'Customer Support',
    description:
      'Dedicated support and assistance for all transformer protection solutions.',
    icon: 'ri-customer-service-2-line',
  },

]

export default function WhyChooseUs() {

  return (
    <section className={styles.chooseSection}>

      <div className="container">

        {/* TITLE */}
        <div className={styles.sectionHeader}>

          <span className={styles.topTag}>
            Why Choose Us
          </span>

          <h2 className={styles.sectionTitle}>
            Trusted Industrial Transformer
            Protection Solutions
          </h2>

        </div>

        {/* CARDS */}
        <div className="row gy-4">

          {features.map((item, index) => (

            <div
              className="col-lg-3 col-md-6"
              key={index}
            >

              <motion.div
                className={styles.featureCard}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                viewport={{
                  once: true,
                  amount: 0.35
                }}
                whileHover={{ y: -10 }}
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