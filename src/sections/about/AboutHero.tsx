'use client'

import styles from '@/styles/About/AboutHero.module.css'

export default function AboutHero() {

  return (

    <section className={styles.heroSection}>

      <div className="container">

        <div className={styles.content}>

          <span className={styles.topTag}>
            About Rinu Transco
          </span>

          <h1 className={styles.heroTitle}>
            Engineering Reliable
            Transformer Protection
            Solutions
          </h1>

          <p className={styles.heroText}>
            Delivering high-quality transformer breathers
            and industrial protection products with
            precision manufacturing and trusted performance.
          </p>

        </div>

      </div>

    </section>

  )
}