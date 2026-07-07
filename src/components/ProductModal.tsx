'use client'

import { useState } from 'react'

import Image from 'next/image'

import styles from '@/styles/Product/ProductModal.module.css'

interface ProductModalProps {
  category: any
}

export default function ProductModal({
  category,
}: ProductModalProps) {

  const [activeProduct, setActiveProduct] =
    useState(category.variants[0])

  return (

    <div
      className="modal fade"
      id={`modal-${category.id}`}
      tabIndex={-1}
      aria-hidden="true"
    >

      <div className={`modal-dialog modal-xl ${styles.modalWrapper}`}>

        <div className={`modal-content ${styles.modalContent}`}>

          {/* CLOSE */}

          <button
            type="button"
            className={styles.closeBtn}
            data-bs-dismiss="modal"
            aria-label="Close"
          >
            ✕
          </button>

          <div className="row g-0">

            {/* LEFT IMAGE */}

            <div className="col-lg-6">

              <div className={styles.imageSection}>

                <Image
                  src={activeProduct.image}
                  alt={activeProduct.name}
                  width={900}
                  height={900}
                  className={styles.productImage}
                />

              </div>

            </div>

            {/* RIGHT CONTENT */}

            <div className="col-lg-6">

              <div className={styles.contentSection}>

                <span className={styles.categoryBadge}>
                  {category.title}
                </span>

                <h2 className={styles.productTitle}>
                  {activeProduct.name}
                </h2>

                {/* REMOVE THIS IF YOU DON'T WANT DESCRIPTION */}

                {/* 
                <p className={styles.description}>
                  {activeProduct.description}
                </p>
                */}

                {/* VARIANT BUTTONS */}

                <div className={styles.variantGrid}>

                  {category.variants.map((item: any) => (

                    <button
                      key={item.name}
                      className={`${styles.variantBtn} ${activeProduct.name === item.name
                          ? styles.activeVariant
                          : ''
                        }`}
                      onClick={() => setActiveProduct(item)}
                    >

                      {item.name}

                    </button>

                  ))}

                </div>

                {/* WHATSAPP BUTTON */}

                <a
                  href={`https://wa.me/91YOURNUMBER?text=Hello, I want inquiry for ${activeProduct.name}`}
                  target="_blank"
                  className={styles.inquiryBtn}
                >
                  <span>Send Inquiry</span>

                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                  >
                    <path
                      d="M5 12H19"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />

                    <path
                      d="M13 6L19 12L13 18"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>

  )

}