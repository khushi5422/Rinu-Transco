'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'

import { productCategories } from '@/data/productCategories'

import styles from '@/styles/Home/ProductCategories.module.css'

export default function ProductCategories() {

  return (
    <section className={styles.productSection}>

      <div className="container">

        {/* SECTION TITLE */}
        <div className={styles.sectionHeader}>

          <span className={styles.topTag}>
            Our Products
          </span>

          <h2 className={styles.sectionTitle}>
            Engineered Transformer
            Protection Solutions
          </h2>

        </div>

        {/* PRODUCTS */}
        <div className="row gy-4">

          {productCategories.map((product) => (

            <div className="col-lg-4 col-md-6" key={product.id}>

              <motion.div
                className={styles.productCard}
                whileHover={{ y: -10 }}
                transition={{ duration: 0.3 }}
              >

                {/* IMAGE */}
                <div className={styles.imageWrapper}>

                  <Image
                    src={product.image}
                    alt={product.title}
                    width={500}
                    height={400}
                    className={styles.productImage}
                  />

                </div>

                {/* CONTENT */}
                <div className={styles.cardContent}>

                  <h3 className={styles.productTitle}>
                    {product.title}
                  </h3>

                  <p className={styles.productText}>
                    {product.description}
                  </p>

                  <Link
                    href="/products"
                    className={styles.readMore}
                  >
                    View Products →
                  </Link>

                </div>

              </motion.div>

            </div>

          ))}

        </div>

      </div>

    </section>
  )
}