'use client'

import { useState, useEffect } from 'react'

import Image from 'next/image'

import { motion } from 'framer-motion'

import { useInView } from 'react-intersection-observer'

import styles from '@/styles/Product/ProductGrid.module.css'

import { productCategories } from '@/data/products'

import ProductModal from '@/components/ProductModal'

export default function ProductGrid() {

  const [activeCategory, setActiveCategory] =
    useState('clear-view')

  return (

    <section className={styles.productSection}>

      <div className="container">

        {/* CATEGORY NAV */}
        <div className={styles.categoryNav}>

          {productCategories.map((category) => (

            <a
              key={category.id}
              href={`#${category.id}`}
              className={`${styles.categoryBtn} ${activeCategory === category.id
                ? styles.activeCategory
                : ''
                }`}
            >
              {category.title}
            </a>

          ))}

        </div>

        {/* CATEGORY GRID */}
        <div className="row gy-4">

          {productCategories.map((category, index) => {

            const { ref, inView } = useInView({
              threshold: 0.3,
            })

            useEffect(() => {

              if (inView) {
                setActiveCategory(category.id)
              }

            }, [inView, category.id])

            return (

              <div
                ref={ref}
                className="col-lg-6"
                key={category.id}
                id={category.id}
              >

                <motion.div
                  className={styles.categoryCard}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.1,
                  }}
                  viewport={{
                    once: true,
                    amount: 0.35
                  }}
                >

                  {/* IMAGE */}
                  <div className={styles.imageWrapper}>

                    <Image
                      src={category.coverImage}
                      alt={category.title}
                      width={800}
                      height={600}
                      className={styles.categoryImage}
                    />

                  </div>

                  {/* CONTENT */}
                  <div className={styles.cardContent}>

                    <h2 className={styles.categoryTitle}>
                      {category.title}
                    </h2>

                    <p className={styles.variantCount}>
                      {category.variants.length}
                      {' '}
                      Products Available
                    </p>

                    <button
                      className={styles.viewBtn}
                      data-bs-toggle="modal"
                      data-bs-target={`#modal-${category.id}`}
                    >
                      View Products
                    </button>

                  </div>

                </motion.div>

                {/* MODAL */}
                <ProductModal
                  category={category}
                />

              </div>

            )

          })}

        </div>

      </div>

    </section>

  )
}