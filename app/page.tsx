'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, Trophy, Users, Zap } from 'lucide-react'

export default function Page() {
  const stats = [
    { label: 'Founded', value: '2015' },
    { label: 'Players', value: '45+' },
    { label: 'Matches Played', value: '200+' },
    { label: 'Trophies Won', value: '12' },
  ]

  const players = [
    { name: 'Alex Johnson', position: 'Forward', number: 9 },
    { name: 'Marcus Silva', position: 'Midfielder', number: 7 },
    { name: 'David Chen', position: 'Defender', number: 4 },
    { name: 'James Wilson', position: 'Goalkeeper', number: 1 },
    { name: 'Pedro Santos', position: 'Forward', number: 10 },
    { name: 'Liam O\'Connor', position: 'Midfielder', number: 8 },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-black via-neutral-950 to-black">
      {/* Hero Section with Logo */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="relative h-screen flex items-center justify-center overflow-hidden"
      >
        {/* Background Effects */}
        <div className="absolute inset-0 bg-gradient-to-b from-red-900/20 to-transparent opacity-50"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-96 h-96 bg-red-600/10 rounded-full blur-3xl opacity-50"></div>
        </div>

        {/* Hero Content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="relative z-10 text-center px-4"
        >
          {/* Large Logo */}
          <motion.div
            variants={itemVariants}
            className="mb-8 flex justify-center"
          >
            <div className="relative w-64 h-64 sm:w-80 sm:h-80">
              <Image
                src="/logo.png"
                alt="Target All Stars FC Logo"
                fill
                className="object-contain drop-shadow-2xl"
                priority
              />
            </div>
          </motion.div>

          {/* Main Heading */}
          <motion.h1 variants={itemVariants} className="text-5xl sm:text-7xl font-bold mb-4 text-white">
            TARGET ALL STARS FC
          </motion.h1>

          {/* Motto */}
          <motion.p
            variants={itemVariants}
            className="text-xl sm:text-2xl text-red-400 font-semibold mb-8 tracking-wide"
          >
            Rising Together, Winning Forever
          </motion.p>

          {/* CTA Button */}
          <Link href="/about">
            <motion.button
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-lg font-bold text-lg flex items-center gap-2 mx-auto transition-colors"
            >
              Explore Our Club
              <ArrowRight size={20} />
            </motion.button>
          </Link>
        </motion.div>
      </motion.section>

      {/* Stats Section */}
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
            className="grid grid-cols-2 md:grid-cols-4 gap-6"
          >
            {stats.map((stat) => (
              <motion.div
                key={stat.label}
                variants={itemVariants}
                className="bg-neutral-900 border border-neutral-800 p-6 rounded-lg text-center hover:border-red-600 transition-colors"
              >
                <p className="text-4xl font-bold text-red-500 mb-2">{stat.value}</p>
                <p className="text-neutral-400 text-sm uppercase tracking-wider">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* About Section */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="py-20 px-4 sm:px-6 lg:px-8 bg-neutral-950/50"
      >
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-4xl font-bold text-white mb-6">About Target All Stars</h2>
            <p className="text-neutral-300 text-lg leading-relaxed mb-8">
              Founded in 2015, Target All Stars FC represents the pinnacle of amateur football excellence. 
              Our club is dedicated to developing talented players and creating an environment where champions are built. 
              With a rich history of achievements and a commitment to community, we stand as a beacon of inspiration for young athletes everywhere.
            </p>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="flex flex-col items-center">
                <Trophy className="w-12 h-12 text-yellow-500 mb-3" />
                <h3 className="font-bold text-white mb-2">Excellence</h3>
                <p className="text-neutral-400 text-sm">Committed to the highest standards</p>
              </div>
              <div className="flex flex-col items-center">
                <Users className="w-12 h-12 text-red-500 mb-3" />
                <h3 className="font-bold text-white mb-2">Community</h3>
                <p className="text-neutral-400 text-sm">Building stronger teams together</p>
              </div>
              <div className="flex flex-col items-center">
                <Zap className="w-12 h-12 text-blue-500 mb-3" />
                <h3 className="font-bold text-white mb-2">Drive</h3>
                <p className="text-neutral-400 text-sm">Passion in every match</p>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* Featured Players Section */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="py-20 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-white mb-12 text-center"
          >
            Our Squad
          </motion.h2>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {players.map((player) => (
              <motion.div
                key={player.number}
                variants={itemVariants}
                whileHover={{ y: -5 }}
                className="bg-gradient-to-br from-neutral-900 to-neutral-950 border border-neutral-800 p-6 rounded-lg hover:border-red-600 transition-all"
              >
                <div className="w-full h-48 bg-gradient-to-br from-red-600/20 to-neutral-900 rounded-lg mb-4 flex items-center justify-center">
                  <span className="text-6xl font-bold text-neutral-700">{player.number}</span>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{player.name}</h3>
                <p className="text-red-400 font-semibold">{player.position}</p>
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
            className="text-3xl sm:text-4xl font-bold text-white mb-6"
          >
            Join Our Community
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-neutral-300 text-lg mb-8"
          >
            Be part of the Target All Stars FC family and witness greatness
          </motion.p>
          <Link href="/contact">
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-lg font-bold text-lg transition-colors"
            >
              Get In Touch
            </motion.button>
          </Link>
        </div>
      </motion.section>
    </main>
  )
}

