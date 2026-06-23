'use client'

import styles from '@/styles/FloatingButtons.module.css'

export default function FloatingButtons() {

  return (

    <div className={styles.floatingWrapper}>

      {/* WHATSAPP */}

      <a
        href="https://wa.me/919737987812"
        target="_blank"
        rel="noopener noreferrer"
        className={styles.whatsappBtn}
      >
        <i className="bi bi-whatsapp"></i>
      </a>

    </div>

  )
}