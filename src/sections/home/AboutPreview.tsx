'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import styles from '@/styles/Home/AboutPreview.module.css'

export default function AboutPreview() {
  return (
    <section className={styles.aboutSection}>

      <div className="container">

        <div className="row align-items-center gy-5">

          {/* LEFT IMAGE */}
          <div className="col-lg-5">

            <motion.div
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{
                once: true,
                amount: 0.35
              }}
              className={styles.imageWrapper}
            >

              <Image
                src="/images/about-image.png"
                alt="Transformer Manufacturing"
                width={600}
                height={500}
                className={styles.aboutImage}
              />

              <div className={styles.floatingCard}>
                <h3>15+</h3>
                <p>Years Experience</p>
              </div>

            </motion.div>

          </div>

          {/* RIGHT CONTENT */}
          <div className="col-lg-7">

            <motion.div
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{
                once: true,
                amount: 0.35
              }}
            >

              <span className={styles.topTag}>
                About Rinu Transco
              </span>

              <h2 className={styles.sectionTitle}>
                Precision Engineered Transformer
                Breathers For Industrial Reliability
              </h2>

              <p className={styles.sectionText}>
                Rinu Transco manufactures high-performance
                transformer breathers designed to protect
                transformer insulation systems from moisture
                contamination and enhance operational efficiency.
              </p>

              <p className={styles.sectionText}>
                With a focus on quality, durability, and
                engineering precision, our products serve
                electrical industries and transformer applications
                across various sectors.
              </p>

              {/* STATS */}
              <div className={styles.statsWrapper}>

                <div className={styles.statBox}>
                  <h3>20+</h3>
                  <p>Products</p>
                </div>

                <div className={styles.statBox}>
                  <h3>100%</h3>
                  <p>Quality Focus</p>
                </div>

                <div className={styles.statBox}>
                  <h3>24/7</h3>
                  <p>Support</p>
                </div>

              </div>

              <Link href="/about" className={styles.aboutBtn}>
                Read More
              </Link>

            </motion.div>

          </div>

        </div>

      </div>

    </section>
  )
}