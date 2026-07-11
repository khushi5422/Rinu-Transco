'use client'

import { useState } from 'react'

import { motion } from 'framer-motion'

import styles from '@/styles/Contact/ContactFormSection.module.css'

export default function ContactFormSection() {

  const [loading, setLoading] = useState(false)

  const [message, setMessage] = useState('')

  const [showPopup, setShowPopup] = useState(false)

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {

    e.preventDefault()

    const form = e.currentTarget

    const formData = new FormData(form)

    const data = {

      user_name: formData.get('user_name'),

      user_email: formData.get('user_email'),

      user_phone: formData.get('user_phone'),

      company_name: formData.get('company_name'),

      message: formData.get('message'),

    }

    try {

      setLoading(true)

      const response = await fetch('/api/contact', {

        method: 'POST',

        headers: {

          'Content-Type': 'application/json',

        },

        body: JSON.stringify(data),

      })

      const result = await response.json()

      if (!result.success) {

        throw new Error('Failed')

      }

      setShowPopup(true)

      setMessage('')

      form.reset()

      const whatsappMessage = `Hello Rinu Transco,

I would like to make an inquiry.

Name: ${data.user_name}

Email: ${data.user_email}

Phone: ${data.user_phone}

Company: ${data.company_name}

Message:

${data.message}`

      setTimeout(() => {

        window.open(

          `https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMessage)}`,

          '_blank'

        )

        setShowPopup(false)

      }, 2000)

    }

    catch (error) {

      console.error(error)

      setMessage('Unable to send inquiry. Please try again.')

    }

    finally {

      setLoading(false)

      setTimeout(() => {

        setMessage('')

      }, 4000)

    }

  }

  return (

    <section className={styles.formSection}>

      <div className="container">

        <div className="row gy-5 align-items-center">

          {/* LEFT CONTENT */}
          <div className="col-lg-5">

            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{
                once: true,
                amount: 0.35
              }}
            >

              <span className={styles.topTag}>
                Get In Touch
              </span>

              <h2 className={styles.sectionTitle}>
                Let’s Build Reliable
                Industrial Solutions Together
              </h2>

              <p className={styles.sectionText}>
                Contact our expert team for transformer
                breather inquiries, quotations,
                manufacturing support, and industrial
                product details.
              </p>

              {/* FEATURES */}
              <div className={styles.featureList}>

                <div className={styles.featureCard}>

                  <div className={styles.iconBox}>
                    <i className="ri-time-line"></i>
                  </div>

                  <div>

                    <h4>Fast Response</h4>

                    <p>
                      Quick inquiry assistance from
                      our support team.
                    </p>

                  </div>

                </div>

                <div className={styles.featureCard}>

                  <div className={styles.iconBox}>
                    <i className="ri-settings-3-line"></i>
                  </div>

                  <div>

                    <h4>Industrial Expertise</h4>

                    <p>
                      Reliable transformer protection
                      product consultation.
                    </p>

                  </div>

                </div>

                <div className={styles.featureCard}>

                  <div className={styles.iconBox}>
                    <i className="ri-shield-check-line"></i>
                  </div>

                  <div>

                    <h4>Quality Assurance</h4>

                    <p>
                      Premium manufacturing standards
                      and trusted quality.
                    </p>

                  </div>

                </div>

              </div>

            </motion.div>

          </div>

          {/* FORM */}
          <div className="col-lg-7">

            <motion.div
              className={styles.formWrapper}
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{
                once: true,
                amount: 0.35
              }}
            >

              <div className={styles.formTop}>

                <h3>
                  Send Inquiry
                </h3>

                <p>
                  Fill out the form and our team
                  will contact you shortly.
                </p>

              </div>

              <form
                onSubmit={handleSubmit}
              >

                <div className="row gy-4">

                  <div className="col-md-6">

                    <input
                      type="text"
                      name="user_name"
                      placeholder="Your Name"
                      className={styles.formControl}
                      required
                    />

                  </div>

                  <div className="col-md-6">

                    <input
                      type="email"
                      name="user_email"
                      placeholder="Email Address"
                      className={styles.formControl}
                      required
                    />

                  </div>

                  <div className="col-md-6">

                    <input
                      type="text"
                      name="user_phone"
                      placeholder="Phone Number"
                      className={styles.formControl}
                    />

                  </div>

                  <div className="col-md-6">

                    <input
                      type="text"
                      name="company_name"
                      placeholder="Company Name"
                      className={styles.formControl}
                    />

                  </div>

                  <div className="col-12">

                    <textarea
                      rows={6}
                      name="message"
                      placeholder="Write Your Inquiry"
                      className={styles.formControl}
                      required
                    ></textarea>

                  </div>

                  <div className="col-12">

                    <button
                      type="submit"
                      className={styles.submitBtn}
                    >

                      {loading
                        ? 'Sending...'
                        : 'Send Message'}

                    </button>

                    {message && (

                      <p className={styles.responseMessage}>
                        {message}
                      </p>

                    )}

                  </div>

                </div>

              </form>

              {showPopup && (

                <div className={styles.successOverlay}>

                  <div className={styles.successPopup}>

                    <div className={styles.successIcon}>

                      ✓

                    </div>

                    <h3>

                      Inquiry Sent Successfully

                    </h3>

                    <p>

                      Thank you for contacting
                      <strong> Rinu Transco.</strong>

                    </p>

                    <p>

                      Redirecting you to WhatsApp...

                    </p>

                    <div className={styles.loader}></div>

                  </div>

                </div>

              )}

            </motion.div>

          </div>

        </div>

      </div>

    </section>

  )
}