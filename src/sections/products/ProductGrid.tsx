'use client'

import { useEffect, useState } from 'react'

import styles from '@/styles/Product/ProductGrid.module.css'

import { productCategories } from '@/data/products'

import ProductCategoryCard from '@/sections/products/ProductCategoryCard'

import SkeletonCard from '@/components/SkeletonCard'

export default function ProductGrid() {

  const [loading, setLoading] = useState(true)

  useEffect(() => {

    const timer = setTimeout(() => {

      setLoading(false)

    }, 1200)

    return () => clearTimeout(timer)

  }, [])

  return (

    <section className={styles.productSection}>

      <div className="container">

        {/* SECTION TITLE */}

        <div className={styles.sectionHeader}>

          <span className={styles.topTag}>
            Featured Categories
          </span>

          <h2 className={styles.sectionTitle}>
            Explore Industrial Product Categories
          </h2>

          <p className={styles.sectionText}>
            Browse our premium transformer breather
            and industrial protection solutions
            engineered for performance and durability.
          </p>

        </div>

        {/* GRID */}

        <div className="row g-4">

          {loading ? (

            Array.from({ length: 6 }).map((_, index) => (

              <div
                key={index}
                className="col-md-6 col-xl-4"
              >

                <SkeletonCard />

              </div>

            ))

          ) : (

            productCategories.map((category, index) => (

              <ProductCategoryCard
                key={category.id}
                category={category}
                index={index}
              />

            ))

          )}

        </div>

      </div>

    </section>

  )

}