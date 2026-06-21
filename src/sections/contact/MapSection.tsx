'use client'

import styles from '@/styles/Contact/MapSection.module.css'

export default function MapSection() {

  return (

    <section className={styles.mapSection}>

      <div className="container">

        {/* HEADER */}
        <div className={styles.sectionHeader}>

          <span className={styles.topTag}>
            Our Location
          </span>

          <h2 className={styles.sectionTitle}>
            Visit Our Office
          </h2>

        </div>

        {/* MAP */}
        <div className={styles.mapWrapper}>

          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7345.470509620439!2d72.63787617601699!3d22.996760879191882!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e867115555555%3A0x1ab93cc7cddbaed0!2sRinu%20Transco!5e0!3m2!1sen!2sin!4v1781960424785!5m2!1sen!2sin"
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
            className={styles.map}
          ></iframe>

        </div>

      </div>

    </section>

  )
}