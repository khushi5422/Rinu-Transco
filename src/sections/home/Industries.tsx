'use client'

import { motion } from 'framer-motion'

import {
  FaBolt,
  FaIndustry,
  FaSolarPanel,
  FaBroadcastTower,
  FaTools,
  FaChargingStation,
} from 'react-icons/fa'

import styles from '@/styles/Home/Industries.module.css'

const industries = [
  {
    icon: <FaBolt />,
    title: 'Power Distribution',
  },
  {
    icon: <FaBroadcastTower />,
    title: 'Electrical Substations',
  },
  {
    icon: <FaTools />,
    title: 'Transformer Manufacturers',
  },
  {
    icon: <FaSolarPanel />,
    title: 'Renewable Energy',
  },
  {
    icon: <FaIndustry />,
    title: 'Industrial Plants',
  },
  {
    icon: <FaChargingStation />,
    title: 'Utility Companies',
  },
]

export default function Industries() {

  return (

    <section className={styles.section}>

      <div className="container">

        <div className={styles.heading}>

          <span>
            Industries We Serve
          </span>

          <h2>
            Trusted Across Critical Power Infrastructure
          </h2>

        </div>

        <div className="row g-4">

          {industries.map((item, index) => (

            <div
              key={index}
              className="col-md-6 col-lg-4"
            >

              <motion.div
                className={styles.card}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.8,
                  delay: index * 0.1,
                }}
              >

                <div className={styles.icon}>
                  {item.icon}
                </div>

                <h3>
                  {item.title}
                </h3>

              </motion.div>

            </div>

          ))}

        </div>

      </div>

    </section>

  )
}