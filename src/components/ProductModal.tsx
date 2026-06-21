'use client'

import { useState } from 'react'

import Image from 'next/image'

import styles from '@/styles/Product/ProductModal.module.css'

type Variant = {
  name: string
  image: string
}

type Category = {
  id: string
  title: string
  coverImage: string
  variants: Variant[]
}

type ProductModalProps = {
  category: Category
}

export default function ProductModal({
  category,
}: ProductModalProps) {

  const [activeVariant, setActiveVariant] = useState(
    category.variants[0]
  )

  return (

    <div
      className="modal fade"
      id={`modal-${category.id}`}
      tabIndex={-1}
      aria-hidden="true"
    >

      <div className="modal-dialog modal-dialog-centered modal-xl">

        <div className={`modal-content ${styles.modalContent}`}>

          {/* CLOSE */}
          <button
            type="button"
            className={`btn-close ${styles.closeBtn}`}
            data-bs-dismiss="modal"
            aria-label="Close"
          ></button>

          <div className="row g-0">

            {/* LEFT IMAGE */}
            <div className="col-lg-6">

              <div className={styles.imageWrapper}>

                <Image
                  src={activeVariant.image}
                  alt={activeVariant.name}
                  width={700}
                  height={700}
                  className={styles.productImage}
                />

              </div>

            </div>

            {/* RIGHT CONTENT */}
            <div className="col-lg-6">

              <div className={styles.content}>

                <span className={styles.topTag}>
                  {category.title}
                </span>

                <h2 className={styles.productTitle}>
                  {activeVariant.name}
                </h2>

                <p className={styles.description}>
                  Premium industrial transformer breather
                  engineered for moisture protection,
                  durability, and reliable performance.
                </p>

                {/* VARIANTS */}
                <div className={styles.variantWrapper}>

                  {category.variants.map((variant, index) => (

                    <button
                      key={index}
                      className={`${styles.variantBtn} ${
                        activeVariant.name === variant.name
                          ? styles.activeVariant
                          : ''
                      }`}
                      onClick={() => setActiveVariant(variant)}
                    >

                      {variant.name}

                    </button>

                  ))}

                </div>

                {/* BUTTON */}
                <a
                  href="/contact"
                  className={styles.inquiryBtn}
                >
                  Send Inquiry
                </a>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>

  )
}