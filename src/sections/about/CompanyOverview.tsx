'use client'

import Image from 'next/image'

import { motion } from 'framer-motion'

import styles from '@/styles/About/CompanyOverview.module.css'

export default function CompanyOverview() {

  return (

    <section className={styles.overviewSection}>

      <div className="container">

        <div className="row align-items-center gy-5">

          {/* IMAGE */}
          <div className="col-lg-6">

            <motion.div
              className={styles.imageWrapper}
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{
                once: true,
                amount: 0.35
              }}
            >

              <Image
                src="/images/company-overview.webp"
                alt="Company Overview"
                width={800}
                height={700}
                className={styles.mainImage}
              />

              {/* FLOATING CARD */}
              <div className={styles.floatingCard}>

                <h3>15+</h3>

                <p>
                  Years Manufacturing Experience
                </p>

              </div>

            </motion.div>

          </div>

          {/* CONTENT */}
          <div className="col-lg-6">

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{
                once: true,
                amount: 0.35
              }}
            >

              <span className={styles.topTag}>
                Company Overview
              </span>

              <h2 className={styles.sectionTitle}>
                Trusted Industrial
                Manufacturing Partner
              </h2>

              <p className={styles.sectionText}>
                Rinu Transco specializes in manufacturing
                premium transformer breathers and industrial
                protection solutions engineered for
                durability, efficiency, and reliable
                performance.
              </p>

              <p className={styles.sectionText}>
                With modern manufacturing practices and
                strict quality standards, we deliver
                products trusted across transformer and
                electrical industries.
              </p>

              {/* FEATURES */}
              <div className={styles.featureGrid}>

                <div className={styles.featureItem}>
                  <i className="ri-checkbox-circle-fill"></i>
                  High Quality Products
                </div>

                <div className={styles.featureItem}>
                  <i className="ri-checkbox-circle-fill"></i>
                  Industrial Grade Materials
                </div>

                <div className={styles.featureItem}>
                  <i className="ri-checkbox-circle-fill"></i>
                  Trusted Manufacturing
                </div>

                <div className={styles.featureItem}>
                  <i className="ri-checkbox-circle-fill"></i>
                  Reliable Performance
                </div>

              </div>

            </motion.div>

          </div>

        </div>

      </div>

    </section>

  )
}