'use client'

import { useRef, useState } from 'react'

import emailjs from '@emailjs/browser'

import { motion } from 'framer-motion'

import styles from '@/styles/Contact/ContactFormSection.module.css'

export default function ContactFormSection() {

  const formRef = useRef<HTMLFormElement>(null)

  const [loading, setLoading] = useState(false)

  const [message, setMessage] = useState('')

  const handleSubmit = async (
    e: React.FormEvent
  ) => {

    e.preventDefault()

    if (!formRef.current) return

    try {

      setLoading(true)

      await emailjs.sendForm(

        process.env
          .NEXT_PUBLIC_EMAILJS_SERVICE_ID!,

        process.env
          .NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,

        formRef.current,

        process.env
          .NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!

      )

      setMessage('Message sent successfully!')

      formRef.current.reset()

    } catch (error) {

      setMessage('Something went wrong.')

    } finally {

      setLoading(false)

      setTimeout(() => {
        setMessage('')
      }, 3000)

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
                ref={formRef}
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

            </motion.div>

          </div>

        </div>

      </div>

    </section>

  )
}