'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowLeft, Trophy, Users, Zap } from 'lucide-react'

export default function AboutPage() {
  const values = [
    {
      icon: Trophy,
      title: 'Excellence',
      description: 'Committed to the highest standards in every aspect of our club',
    },
    {
      icon: Users,
      title: 'Community',
      description: 'Building stronger teams and fostering lasting relationships',
    },
    {
      icon: Zap,
      title: 'Drive',
      description: 'Passion, determination, and relentless pursuit of greatness',
    },
  ]

  const milestones = [
    { year: '2015', event: 'Club Founded' },
    { year: '2016', event: 'First Championship Win' },
    { year: '2018', event: 'Regional Title' },
    { year: '2020', event: '100 Matches Milestone' },
    { year: '2022', event: 'National Recognition' },
    { year: '2024', event: 'Youth Academy Launch' },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } },
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-black via-neutral-950 to-black">
      {/* Header Section */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="relative py-20 px-4 sm:px-6 lg:px-8 border-b border-neutral-800"
      >
        <div className="max-w-6xl mx-auto">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-red-500 hover:text-red-400 mb-8 transition-colors"
          >
            <ArrowLeft size={20} />
            Back to Home
          </Link>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-5xl sm:text-6xl font-bold text-white mb-4">About Target All Stars FC</h1>
            <p className="text-xl text-neutral-300">
              Discover the story, values, and vision behind our club
            </p>
          </motion.div>
        </div>
      </motion.section>

      {/* Club History */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="py-20 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-white mb-6">Our Story</h2>
            <p className="text-neutral-300 text-lg leading-relaxed mb-6">
              Founded in 2015, Target All Stars FC emerged from a vision to create a football club that represents excellence, unity, and ambition. What started as a group of passionate athletes has grown into a powerhouse organization with over 45 dedicated players, a thriving youth academy, and a loyal community of supporters.
            </p>
            <p className="text-neutral-300 text-lg leading-relaxed">
              Our journey has been marked by historic victories, personal triumphs, and an unwavering commitment to developing not just great footballers, but great individuals. Every match, every training session, and every interaction reflects our core mission: to inspire excellence and prove that with unity and determination, anything is possible.
            </p>
          </motion.div>
        </div>
      </motion.section>

      {/* Core Values */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="py-20 px-4 sm:px-6 lg:px-8 bg-neutral-950/50"
      >
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-white mb-12 text-center"
          >
            Our Core Values
          </motion.h2>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-8"
          >
            {values.map((value) => {
              const Icon = value.icon
              return (
                <motion.div
                  key={value.title}
                  variants={itemVariants}
                  className="bg-neutral-900 border border-neutral-800 p-8 rounded-lg hover:border-red-600 transition-colors text-center"
                >
                  <Icon className="w-16 h-16 text-red-500 mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-white mb-3">{value.title}</h3>
                  <p className="text-neutral-400">{value.description}</p>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </motion.section>

      {/* Timeline */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="py-20 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-4xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-white mb-12 text-center"
          >
            Our Journey
          </motion.h2>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            {milestones.map((milestone, index) => (
              <motion.div
                key={milestone.year}
                variants={itemVariants}
                className="flex gap-6 items-start"
              >
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-full bg-red-600 text-white font-bold">
                    {milestone.year}
                  </div>
                </div>
                <div className="flex-grow">
                  <h3 className="text-xl font-bold text-white">{milestone.event}</h3>
                  <div className="mt-1 h-1 bg-neutral-800 w-full"></div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* CTA Section */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-red-900/20 to-neutral-950"
      >
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-white mb-6"
          >
            Want to Learn More?
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            viewport={{ once: true }}
            className="flex gap-4 justify-center flex-wrap"
          >
            <Link
              href="/players"
              className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-lg font-bold transition-colors"
            >
              Meet Our Squad
            </Link>
            <Link
              href="/contact"
              className="bg-neutral-800 hover:bg-neutral-700 text-white px-8 py-4 rounded-lg font-bold transition-colors"
            >
              Contact Us
            </Link>
          </motion.div>
        </div>
      </motion.section>
    </main>
  )
}
