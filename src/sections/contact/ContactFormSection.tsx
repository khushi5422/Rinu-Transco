'use client'

import { useState } from 'react'

import { motion } from 'framer-motion'

import styles from '@/styles/Contact/ContactFormSection.module.css'
import { sendWhatsAppInquiry } from '@/components/whatsapp';
import { sendInquiryEmail } from '@/components/email';

export default function ContactFormSection() {


  const [loading, setLoading] = useState(false);

  const [success, setSuccess] = useState('');

  const [formData, setFormData] = useState({

    user_name: "",
    user_email: "",
    user_phone: "",
    user_company: "",
    message: ""

  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {

    const {
      name,
      value
    } = e.target;


    setFormData(prev => ({

      ...prev,
      [name]: value

    }));

  };

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {

    e.preventDefault();


    console.log("🚀 Contact Form Submitted");


    console.log(
      "📦 Contact Form Data:",
      formData
    );



    if (
      !formData.user_name ||
      !formData.user_phone
    ) {

      console.log(
        "❌ Validation Failed",
        {
          name: formData.user_name,
          phone: formData.user_phone
        }
      );


      alert(
        "Please fill name and phone number"
      );

      return;

    }



    try {


      setLoading(true);


      console.log(
        "📧 Sending EmailJS..."
      );



      const emailResponse =
        await sendInquiryEmail(formData);



      console.log(
        "✅ EmailJS Response:",
        emailResponse
      );



      console.log(
        "📱 Sending WhatsApp..."
      );



      sendWhatsAppInquiry(formData);



      console.log(
        "✅ WhatsApp function executed"
      );



      setSuccess(
        "Thank you! We will contact you soon."
      );



      console.log(
        "🧹 Resetting form..."
      );



      setFormData({

        user_name: "",
        user_email: "",
        user_phone: "",
        user_company: "",
        message: ""

      });


    }

    catch (error) {


      console.error(
        "❌ Contact Form Error:",
        error
      );


      setSuccess(
        "Something went wrong. Please try again."
      );


    }


    finally {


      console.log(
        "🏁 Contact Form Process Finished"
      );


      setLoading(false);


    }

  };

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
                      value={formData.user_name}
                      onChange={handleChange}
                      className={styles.formControl}
                      required
                    />

                  </div>

                  <div className="col-md-6">

                    <input
                      type="email"
                      name="user_email"
                      placeholder="Email Address"
                      value={formData.user_email}
                      onChange={handleChange}
                      className={styles.formControl}
                      required
                    />

                  </div>

                  <div className="col-md-6">

                    <input
                      type="text"
                      name="user_phone"
                      placeholder="Phone Number"
                      value={formData.user_phone}
                      onChange={handleChange}
                      required
                      className={styles.formControl}
                    />

                  </div>

                  <div className="col-md-6">

                    <input
                      type="text"
                      name="user_company"
                      placeholder="Company Name"
                      value={formData.user_company}
                      onChange={handleChange}
                      className={styles.formControl}
                    />

                  </div>

                  <div className="col-12">

                    <textarea
                      rows={6}
                      name="message"
                      placeholder="Write Your Inquiry"
                      value={formData.message}
                      onChange={handleChange}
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

                    {success && (

                      <p className={styles.responseMessage}>
                        {success}
                      </p>

                    )}

                  </div>

                </div>

              </form>

              {/* {showPopup && (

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

              )} */}

            </motion.div>

          </div>

        </div>

      </div>

    </section>

  )
}