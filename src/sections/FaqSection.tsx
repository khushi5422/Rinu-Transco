'use client'

import { motion } from 'framer-motion'

import styles from '@/styles/Home/FaqSection.module.css'

const faqs = [
  {
    question: 'What are transformer breathers used for?',
    answer:
      'Transformer breathers prevent moisture contamination by filtering incoming air through silica gel.',
  },

  {
    question: 'Do you manufacture custom products?',
    answer:
      'Yes, we provide customized transformer breather solutions as per industrial requirements.',
  },

  {
    question: 'Which industries use your products?',
    answer:
      'Our products are used in transformer, power, electrical, and industrial sectors.',
  },

  {
    question: 'Why is moisture protection important?',
    answer:
      'Moisture can reduce insulation performance and affect transformer efficiency.',
  },
]

export default function FaqSection() {

  return (
    <section className={styles.faqSection}>

      <div className="container">

        <div className="row align-items-start gy-5">

          {/* LEFT SIDE */}
          <div className="col-lg-4">

            <motion.div
              className={styles.leftContent}
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{
                once: true,
                amount: 0.35
              }}
            >

              <span className={styles.topTag}>
                FAQ
              </span>

              <h2 className={styles.sectionTitle}>
                Frequently Asked Questions
              </h2>

              <p className={styles.sectionText}>
                Find answers to common questions regarding
                transformer breathers and industrial protection solutions.
              </p>

            </motion.div>

          </div>

          {/* RIGHT SIDE */}
          <div className="col-lg-8">

            <div
              className={`accordion ${styles.customAccordion}`}
              id="faqAccordion"
            >

              {faqs.map((faq, index) => (

                <motion.div
                  key={index}
                  className={styles.accordionItem}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  viewport={{
                    once: true,
                    amount: 0.35
                  }}
                >

                  <h2 className="accordion-header">

                    <button
                      className={`accordion-button ${index !== 0 ? 'collapsed' : ''
                        } ${styles.accordionButton}`}
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target={`#faq${index}`}
                    >

                      {faq.question}

                    </button>

                  </h2>

                  <div
                    id={`faq${index}`}
                    className={`accordion-collapse collapse ${index === 0 ? 'show' : ''
                      }`}
                    data-bs-parent="#faqAccordion"
                  >

                    <div className={styles.accordionBody}>
                      {faq.answer}
                    </div>

                  </div>

                </motion.div>

              ))}

            </div>

          </div>

        </div>

      </div>

    </section>
  )
}