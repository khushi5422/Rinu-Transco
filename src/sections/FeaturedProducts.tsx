'use client'

import Image from 'next/image'

import { Swiper, SwiperSlide } from 'swiper/react'

import {
  Autoplay,
  FreeMode
} from 'swiper/modules'

import 'swiper/css'
import 'swiper/css/free-mode'

import { motion } from 'framer-motion'

import styles from '@/styles/Home/FeaturedProducts.module.css'

const featuredProducts = [

  {
    id: 1,
    title: '250 gram Clear View Breather',
    image: '/images/products/clear-view-250gm.png',
  },

  {
    id: 2,
    title: '500 gram Clear View Breather',
    image: '/images/products/clear-view-500gm.png',
  },

  {
    id: 3,
    title: '250 gram Metal View Breather',
    image: '/images/products/metal-type-250gm.png',
  },

  {
    id: 4,
    title: '500 gram Metal View Breather',
    image: '/images/products/metal-type-500gm.png',
  },

  {
    id: 5,
    title: '1 kg Top Roof Cover',
    image: '/images/products/1kg-toproof-cover.png',
  },
  {
    id: 6,
    title: 'Gear Box Breather 650 gm',
    image: '/images/products/gearbox-breather-250gm.png',
  },
  {
    id: 7,
    title: '500gm Top Roof Cover',
    image: '/images/products/500gm-toproof-cover.png',
  },
]

export default function FeaturedProducts() {

  return (

    <section className={styles.featuredSection}>

      <div className="container">

        {/* HEADER */}
        <motion.div
          className={styles.sectionHeader}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{
            once: true,
            amount: 0.35
          }}
        >

          <span className={styles.topTag}>
            Featured Products
          </span>

          <h2 className={styles.sectionTitle}>
            Premium Industrial
            Product Range
          </h2>

          <p className={styles.sectionText}>
            Explore our high-quality transformer
            breather solutions engineered for
            industrial performance and reliability.
          </p>

        </motion.div>

      </div>

      {/* SLIDER */}
      <div className={styles.sliderWrapper}>

        <Swiper
          modules={[
            Autoplay,
            FreeMode
          ]}
          slidesPerView={'auto'}
          spaceBetween={24}
          loop={true}
          speed={5000}
          freeMode={true}
          allowTouchMove={false}
          autoplay={{
            delay: 0,
            disableOnInteraction: false,
          }}
          breakpoints={{

            320: {
              spaceBetween: 16,
            },

            768: {
              spaceBetween: 24,
            },

          }}
          className={styles.swiper}
        >

          {featuredProducts.map((product) => (

            <SwiperSlide
              key={product.id}
              className={styles.slide}
            >

              <div className={styles.productCard}>

                <div className={styles.imageWrapper}>

                  <Image
                    src={product.image}
                    alt={product.title}
                    width={1200}
                    height={1200}
                    className={styles.productImage}
                  />

                </div>

                <div className={styles.cardContent}>

                  <h3>
                    {product.title}
                  </h3>

                  <a href="/products">
                    View Product
                  </a>

                </div>

              </div>

            </SwiperSlide>

          ))}

        </Swiper>

      </div>

    </section>

  )
}