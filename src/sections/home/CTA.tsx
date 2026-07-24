'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

import styles from '@/styles/Home/CallToAction.module.css'

export default function CallToAction() {

  const [position, setPosition] = useState({
    x: 0,
    y: 0,
  })

  const handleMouseMove = (
    e: React.MouseEvent<HTMLDivElement>
  ) => {

    const rect = e.currentTarget.getBoundingClientRect()

    setPosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    })
  }

  return (
    <section className={styles.ctaSection}>

      <div className="container">

        <motion.div
          className={styles.ctaWrapper}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{
            once: true,
            amount: 0.35
          }}
          onMouseMove={handleMouseMove}
        >

          {/* CURSOR GLOW */}
          <div
            className={styles.cursorGlow}
            style={{
              left: `${position.x}px`,
              top: `${position.y}px`,
            }}
          ></div>

          {/* LEFT CONTENT */}
          <div className={styles.ctaContent}>

            <span className={styles.topTag}>
              Industrial Transformer Solutions
            </span>

            <h2 className={styles.ctaTitle}>
              Looking For Reliable Transformer
              Breather Solutions?
            </h2>

            <p className={styles.ctaText}>
              Connect with us for premium quality transformer
              breathers and industrial protection products.
            </p>

          </div>

          {/* BUTTONS */}
          <div className={styles.buttonGroup}>

            <a
              href="/contact"
              className={styles.primaryBtn}
            >
              Contact Us
            </a>

            <a
              href="/products"
              className={styles.secondaryBtn}
            >
              Explore Products
            </a>

          </div>

        </motion.div>

      </div>

    </section>
  )
}