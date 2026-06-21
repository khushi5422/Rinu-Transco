'use client'

import styles from '@/styles/Product/ProductHero.module.css'

export default function ProductHero() {

  return (
    <section className={styles.heroSection}>

      <div className="container">

        <div className={styles.content}>

          <span className={styles.topTag}>
            Our Products
          </span>

          <h1 className={styles.heroTitle}>
            Transformer Breathers &
            Industrial Protection Solutions
          </h1>

          <p className={styles.heroText}>
            Explore our range of premium transformer
            breathers engineered for reliable industrial
            performance and moisture protection.
          </p>

        </div>

      </div>

    </section>
  )
}