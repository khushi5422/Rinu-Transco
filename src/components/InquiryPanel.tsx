'use client'

import {
  useEffect,
  useState,
} from 'react'

import {
  motion,
  AnimatePresence,
} from 'framer-motion'

import styles from '@/styles/InquiryPanel.module.css'

export default function InquiryPanel({
  isOpen,
  onClose,
}: {
  isOpen: boolean
  onClose: () => void
}) {

  const [loading, setLoading] =
    useState(false)

  const [formData, setFormData] =
    useState({

      name: '',
      company: '',
      phone: '',
      email: '',
      product: '',
      message: '',

    })

  // BODY SCROLL LOCK

  useEffect(() => {

    if (isOpen) {
      document.body.style.overflow = 'hidden'
    }
    else {
      document.body.style.overflow = 'auto'
    }

    return () => {
      document.body.style.overflow = 'auto'
    }

  }, [isOpen])

  // HANDLE INPUT

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement |
      HTMLTextAreaElement
    >
  ) => {

    setFormData({

      ...formData,

      [e.target.name]:
        e.target.value,

    })

  }

  // SUBMIT FORM

//   const handleSubmit = async (
//     e: React.FormEvent
//   ) => {

//     e.preventDefault()

//     setLoading(true)

//     try {

//       // SEND EMAIL

//       await fetch('/api/inquiry', {

//         method: 'POST',

//         headers: {
//           'Content-Type':
//             'application/json',
//         },

//         body: JSON.stringify(formData),

//       })

//       // WHATSAPP MESSAGE

//       const whatsappMessage = `

// Hello Rinu Transco,

// Name: ${formData.name}

// Company: ${formData.company}

// Phone: ${formData.phone}

// Email: ${formData.email}

// Product Interested In:
// ${formData.product}

// Requirement:
// ${formData.message}

//       `

//       // OPEN WHATSAPP

//       window.open(

//         `https://wa.me/919737987812?text=${encodeURIComponent(whatsappMessage)}`,

//         '_blank'

//       )

//       // RESET FORM

//       setFormData({

//         name: '',
//         company: '',
//         phone: '',
//         email: '',
//         product: '',
//         message: '',

//       })

//       // CLOSE PANEL

//       onClose()

//       alert(
//         'Inquiry submitted successfully!'
//       )

//     } catch (error) {

//       alert(
//         'Something went wrong.'
//       )

//     } finally {

//       setLoading(false)

//     }

//   }

  return (

    <AnimatePresence>

      {isOpen && (

        <>

          {/* BACKDROP */}

          <motion.div
            className={styles.backdrop}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* PANEL */}

          <motion.div
            className={styles.panel}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{
              duration: 0.45,
            }}
          >

            {/* HEADER */}

            <div className={styles.header}>

              <div>

                <span className={styles.tag}>
                  Quick Inquiry
                </span>

                <h2 className={styles.title}>
                  Get Quote
                </h2>

              </div>

              <button
                onClick={onClose}
                className={styles.closeBtn}
              >
                ✕
              </button>

            </div>

            {/* FORM */}

            <form
              className={styles.form}
              // onSubmit={handleSubmit}
            >

              {/* NAME */}

              <div className={styles.inputGroup}>

                <label>Name</label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />

              </div>

              {/* COMPANY */}

              <div className={styles.inputGroup}>

                <label>Company Name</label>

                <input
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                />

              </div>

              {/* PHONE */}

              <div className={styles.inputGroup}>

                <label>Phone Number</label>

                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />

              </div>

              {/* EMAIL */}

              <div className={styles.inputGroup}>

                <label>Email Address</label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                />

              </div>

              {/* PRODUCT */}

              <div className={styles.inputGroup}>

                <label>
                  Product Interested In
                </label>

                <input
                  type="text"
                  name="product"
                  value={formData.product}
                  onChange={handleChange}
                />

              </div>

              {/* MESSAGE */}

              <div className={styles.inputGroup}>

                <label>Requirement</label>

                <textarea
                  rows={5}
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                />

              </div>

              {/* SUBMIT */}

              <button
                type="submit"
                className={styles.submitBtn}
                disabled={loading}
              >

                {loading
                  ? 'Submitting...'
                  : 'Submit Inquiry'
                }

              </button>

            </form>

          </motion.div>

        </>

      )}

    </AnimatePresence>

  )
}