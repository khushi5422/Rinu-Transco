'use client'

import Image from 'next/image'

import { motion } from 'framer-motion'

import styles from '@/styles/Product/ProductGrid.module.css'

import ProductModal from '@/components/ProductModal'

interface ProductCategoryCardProps{
  category:any
  index:number
}

export default function ProductCategoryCard({
  category,
  index,
}:ProductCategoryCardProps){

  return(

    <div
      className="col-md-6 col-xl-4"
    >

      <motion.div
        className={styles.categoryCard}
        initial={{
          opacity:0,
          y:40,
        }}
        whileInView={{
          opacity:1,
          y:0,
        }}
        transition={{
          duration:0.6,
          delay:index * 0.1,
        }}
        viewport={{
          once:true,
          amount:0.2,
        }}
      >

        {/* IMAGE */}

        <div className={styles.imageWrapper}>

          <Image
            src={category.coverImage}
            alt={category.title}
            width={1400}
            height={1400}
            className={styles.categoryImage}
          />

        </div>

        {/* CONTENT */}

        <div className={styles.cardContent}>

          <span className={styles.categoryBadge}>
            Industrial Category
          </span>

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

}