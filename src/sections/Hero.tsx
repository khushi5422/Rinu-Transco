'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { heroSlides } from '@/data/heroSlides'
import styles from '@/styles/Home/Hero.module.css'

export default function Hero() {

  return (
    <section className={styles.heroSection}>

      <div
        id="heroCarousel"
        className="carousel slide carousel-fade"
        data-bs-ride="carousel"
        data-bs-interval="1500"
        data-bs-pause="false"
      >

        {/* INDICATORS */}
        <div className="carousel-indicators">

          {heroSlides.map((slide, index) => (
            <button
              key={slide.id}
              type="button"
              data-bs-target="#heroCarousel"
              data-bs-slide-to={index}
              className={index === 0 ? 'active' : ''}
            ></button>
          ))}

        </div>

        {/* SLIDES */}
        <div className="carousel-inner">

          {heroSlides.map((slide, index) => (

            <div
              key={slide.id}
              className={`carousel-item ${index === 0 ? 'active' : ''}`}
            >

              <div className="container">

                <div className="row align-items-center min-vh-100">

                  {/* LEFT CONTENT */}
                  <div className="col-lg-5">

                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.5,
                        ease: 'easeOut',
                      }}
                    >

                      <span className={styles.topTag}>
                        Rinu Transco
                      </span>

                      <h1 className={styles.heroTitle}>
                        {slide.title}
                      </h1>

                      <p className={styles.heroText}>
                        {slide.description}
                      </p>

                      <div className={styles.buttonGroup}>

                        <a
                          href="/products"
                          className={styles.primaryBtn}
                        >
                          Explore Products
                        </a>

                        <a
                          href="/contact"
                          className={styles.secondaryBtn}
                        >
                          Contact Us
                        </a>

                      </div>

                    </motion.div>

                  </div>

                  {/* RIGHT IMAGE */}
                  <div className="col-lg-7">

                    <div className={styles.heroImageWrapper}>

                      <Image
                        src={slide.image}
                        alt={slide.title}
                        fill
                        priority={index === 0}
                        quality={90}
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className={styles.heroImage}
                      />

                    </div>

                  </div>

                </div>

              </div>

            </div>

          ))}

        </div>

        {/* PREV BUTTON */}
        <button
          className={`carousel-control-prev ${styles.carouselBtn}`}
          type="button"
          data-bs-target="#heroCarousel"
          data-bs-slide="prev"
        >
          <span className="carousel-control-prev-icon"></span>
        </button>

        {/* NEXT BUTTON */}
        <button
          className={`carousel-control-next ${styles.carouselBtn}`}
          type="button"
          data-bs-target="#heroCarousel"
          data-bs-slide="next"
        >
          <span className="carousel-control-next-icon"></span>
        </button>

      </div>

    </section>
  )
}