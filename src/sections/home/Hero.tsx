'use client'
import "react-responsive-carousel/lib/styles/carousel.min.css";
import React, { useState, useEffect } from "react";
import { Carousel } from "react-responsive-carousel";
import Link from "next/link";
import Image from "next/image";
import styles from '@/styles/Home/Hero.module.css'

const images = [
  {
    image: "hero-slide-1.png",
    title: "Precision Engineered Transformer Breathers ",
    description:
      "High performance breather solutions designed to protect transformers and enhance operational reliability.",
  }
  ,
  {
    image: "hero-slide-2.png",
    title: "Reliable Moisture Protection Solutions",
    description:
      "Industrial grade transformer breathers manufactured with engineering precision and quality assurance.",
  },
  {
    image: "hero-slide-3.png",
    title: "High Quality Industrial Transformer Accessories",
    description:
      "Delivering durable transformer protection products for electrical industries and power sectors.",
  },
  {
    image: "hero-slide-4.png",
    title: "High Quality Industrial Transformer Accessories",
    description:
      "Delivering durable transformer protection products for electrical industries and power sectors.",
  },
  {
    image: "hero-slide-5.png",
    title: "Reliable Moisture Protection Solutions",
    description:
      "Industrial grade transformer breathers manufactured with engineering precision and quality assurance.",
  },

];

export default function HeroCarousel() {


  const [selectedImageIndex, setSelectedImageIndex] = useState(0);



  return (

    <Carousel

      className={styles.custom}

      selectedItem={selectedImageIndex}

      onChange={(index) => setSelectedImageIndex(index)}

      showThumbs={false}

      showStatus={false}

      showArrows={true}

      autoPlay={true}

      infiniteLoop={true}

      interval={5000}

      stopOnHover={true}

      preventMovementUntilSwipeScrollTolerance={true}

      swipeScrollTolerance={80}

    >


      {

        images.map((image, index) => (


          <div

            key={index}
            className={styles.heroSlide}

          >


            <Image

              src={`/${image.image}`}

              alt={image.title}

              fill

              priority={index === 0}
              className={styles.carouselImage}

            />



            <div className={styles.heroOverlay}></div>



            <div

              className={`
${styles.heroContent}
${index === selectedImageIndex ? styles.heroContentActive : ""}
`}

            >


              {/* <span className={styles.heroEyebrow}>

                RINU TRANSCcccccO

              </span> */}



              <h1 style={{ color: "white" }}>

                {image.title}

              </h1>



              <p style={{ color: "white" }}>

                {image.description}

              </p>



              <div className={styles.heroActions}>


                <Link

                  href="/products"

                  className={styles.heroPrimaryBtn}

                >

                  View Products

                </Link>



                <Link

                  href="/contact"

                  className={styles.heroSecondaryBtn}

                >

                  Request Inquiry

                </Link>



              </div>


            </div>



          </div>


        ))

      }


    </Carousel>


  )

}
