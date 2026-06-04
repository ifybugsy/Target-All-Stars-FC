'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowLeft, Trophy, Medal, Star } from 'lucide-react'

export default function TrophiesPage() {
  const trophies = [
    { name: 'National Championship', year: 2023, category: 'Premier', icon: Trophy },
    { name: 'Regional Title', year: 2022, category: 'Division A', icon: Medal },
    { name: 'Cup Winners', year: 2021, category: 'Cup Competition', icon: Trophy },
    { name: 'Best Team Performance', year: 2023, category: 'Award', icon: Star },
    { name: 'Youth Champions', year: 2022, category: 'Youth Division', icon: Trophy },
    { name: 'Fair Play Award', year: 2023, category: 'Award', icon: Medal },
    { name: 'League Runners-Up', year: 2021, category: 'Runner-up', icon: Star },
    { name: 'Season Best Attackers', year: 2023, category: 'Team Award', icon: Trophy },
    { name: 'Community Excellence', year: 2022, category: 'Community', icon: Medal },
    { name: 'Most Improved Team', year: 2020, category: 'Development', icon: Star },
    { name: 'Unbeaten Season Record', year: 2019, category: 'Season Achievement', icon: Trophy },
    { name: 'Top Scorers League', year: 2023, category: 'Player Award', icon: Medal },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.05, delayChildren: 0.2 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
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
            <h1 className="text-5xl sm:text-6xl font-bold text-white mb-4">Our Achievements</h1>
            <p className="text-xl text-neutral-300">
              A showcase of our competitive spirit and excellence in football
            </p>
          </motion.div>
        </div>
      </motion.section>

      {/* Achievements Grid */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="py-20 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {trophies.map((trophy, index) => {
              const Icon = trophy.icon
              return (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  whileHover={{ scale: 1.05 }}
                  className="bg-gradient-to-br from-neutral-900 to-neutral-950 border border-neutral-800 p-8 rounded-lg hover:border-red-600 transition-all text-center"
                >
                  <Icon className="w-12 h-12 text-yellow-500 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-white mb-2">{trophy.name}</h3>
                  <p className="text-red-400 font-semibold mb-4">{trophy.category}</p>
                  <p className="text-neutral-400 text-sm">Won in {trophy.year}</p>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </motion.section>

      {/* Trophy Stats */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="py-20 px-4 sm:px-6 lg:px-8 bg-neutral-950/50"
      >
        <div className="max-w-4xl mx-auto">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center"
          >
            <motion.div variants={itemVariants} className="bg-neutral-900 border border-neutral-800 p-8 rounded-lg">
              <Trophy className="w-12 h-12 text-yellow-500 mx-auto mb-4" />
              <p className="text-4xl font-bold text-red-500 mb-2">12</p>
              <p className="text-neutral-400">Major Trophies</p>
            </motion.div>
            <motion.div variants={itemVariants} className="bg-neutral-900 border border-neutral-800 p-8 rounded-lg">
              <Medal className="w-12 h-12 text-blue-400 mx-auto mb-4" />
              <p className="text-4xl font-bold text-red-500 mb-2">8</p>
              <p className="text-neutral-400">Championship Titles</p>
            </motion.div>
            <motion.div variants={itemVariants} className="bg-neutral-900 border border-neutral-800 p-8 rounded-lg">
              <Star className="w-12 h-12 text-purple-400 mx-auto mb-4" />
              <p className="text-4xl font-bold text-red-500 mb-2">25+</p>
              <p className="text-neutral-400">Special Recognitions</p>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* Timeline of Major Wins */}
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
            className="text-3xl font-bold text-white mb-12 text-center"
          >
            Recent Victories
          </motion.h2>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            {trophies.slice(0, 5).map((trophy, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="bg-neutral-900 border border-neutral-800 p-6 rounded-lg hover:border-red-600 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-white">{trophy.name}</h3>
                    <p className="text-neutral-400 text-sm mt-1">{trophy.category}</p>
                  </div>
                  <span className="bg-red-600 text-white px-4 py-2 rounded-lg font-bold">{trophy.year}</span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>
    </main>
  )
}
