'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'

import styles from '@/styles/Home/QualityAssurance.module.css'

const qualityPoints = [
  'Strict quality inspection process',
  'Durable industrial-grade materials',
  'Precision engineered manufacturing',
  'Reliable transformer protection solutions',
]

export default function QualityAssurance() {

  return (
    <section className={styles.qualitySection}>

      <div className="container">

        <div className="row align-items-center gy-5">

          {/* LEFT CONTENT */}
          <div className="col-lg-6">

            <motion.div
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{
                once: true,
                amount: 0.35
              }}
            >

              <span className={styles.topTag}>
                Quality Assurance
              </span>

              <h2 className={styles.sectionTitle}>
                Delivering Trusted Quality
                In Every Product
              </h2>

              <p className={styles.sectionText}>
                Our transformer breathers are manufactured
                with strict quality standards to ensure
                reliable performance, durability, and
                long-term operational safety.
              </p>

              {/* CHECKLIST */}
              <div className={styles.checkList}>

                {qualityPoints.map((item, index) => (

                  <div
                    className={styles.checkItem}
                    key={index}
                  >

                    <i className="ri-checkbox-circle-fill"></i>

                    <span>{item}</span>

                  </div>

                ))}

              </div>

            </motion.div>

          </div>

          {/* RIGHT IMAGE */}
          <div className="col-lg-6">

            <motion.div
              className={styles.imageWrapper}
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{
                once: true,
                amount: 0.35
              }}
            >

              <Image
                src="/images/quality-image.webp"
                alt="Quality Assurance"
                width={700}
                height={550}
                className={styles.qualityImage}
              />

              {/* FLOATING BADGE */}
              <div className={styles.floatingCard}>

                <h3>100%</h3>

                <p>Quality Focused Manufacturing</p>

              </div>

            </motion.div>

          </div>

        </div>

      </div>

    </section>
  )
}