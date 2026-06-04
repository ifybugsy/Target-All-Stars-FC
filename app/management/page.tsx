'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowLeft, Users, Award, Briefcase } from 'lucide-react'

export default function ManagementPage() {
  const management = [
    { name: 'John Bradley', position: 'Club President', role: 'Leadership', since: 2015 },
    { name: 'Sarah Johnson', position: 'General Manager', role: 'Operations', since: 2017 },
    { name: 'Coach Michael Davis', position: 'Head Coach', role: 'Coaching', since: 2020 },
    { name: 'Emma Wilson', position: 'Assistant Coach', role: 'Training', since: 2021 },
    { name: 'Robert Chen', position: 'Director of Youth Academy', role: 'Development', since: 2018 },
    { name: 'Lisa Martinez', position: 'Team Doctor', role: 'Medical', since: 2019 },
    { name: 'Mark Thompson', position: 'Sports Analyst', role: 'Analytics', since: 2022 },
    { name: 'Jennifer Lee', position: 'Community Manager', role: 'Community', since: 2020 },
  ]

  const departments = [
    {
      name: 'Leadership',
      icon: Briefcase,
      description: 'Strategic direction and club governance',
      members: 2,
    },
    {
      name: 'Coaching Staff',
      icon: Award,
      description: 'Player development and match strategy',
      members: 3,
    },
    {
      name: 'Medical Team',
      icon: Users,
      description: 'Health and performance monitoring',
      members: 1,
    },
    {
      name: 'Operations',
      icon: Briefcase,
      description: 'Administration and logistics',
      members: 2,
    },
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
            <h1 className="text-5xl sm:text-6xl font-bold text-white mb-4">Management Team</h1>
            <p className="text-xl text-neutral-300">
              The dedicated professionals behind Target All Stars FC
            </p>
          </motion.div>
        </div>
      </motion.section>

      {/* Management Grid */}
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
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {management.map((member) => (
              <motion.div
                key={member.name}
                variants={itemVariants}
                whileHover={{ y: -5 }}
                className="bg-gradient-to-br from-neutral-900 to-neutral-950 border border-neutral-800 rounded-lg overflow-hidden hover:border-red-600 transition-all"
              >
                <div className="w-full h-40 bg-gradient-to-br from-red-600/20 to-neutral-900 flex items-center justify-center">
                  <div className="w-24 h-24 rounded-full bg-red-600/30 border-2 border-red-600"></div>
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-white text-sm">{member.name}</h3>
                  <p className="text-red-400 text-xs font-semibold mt-1">{member.position}</p>
                  <p className="text-neutral-400 text-xs mt-2">Since {member.since}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* Departments */}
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
            Our Departments
          </motion.h2>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {departments.map((dept) => {
              const Icon = dept.icon
              return (
                <motion.div
                  key={dept.name}
                  variants={itemVariants}
                  className="bg-neutral-900 border border-neutral-800 p-6 rounded-lg hover:border-red-600 transition-colors text-center"
                >
                  <Icon className="w-10 h-10 text-red-500 mx-auto mb-3" />
                  <h3 className="text-lg font-bold text-white mb-2">{dept.name}</h3>
                  <p className="text-neutral-400 text-sm mb-4">{dept.description}</p>
                  <p className="text-red-400 font-semibold">{dept.members} Members</p>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </motion.section>

      {/* Organization Stats */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="py-20 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-4xl mx-auto">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6"
          >
            <motion.div variants={itemVariants} className="bg-neutral-900 border border-neutral-800 p-6 rounded-lg text-center">
              <p className="text-3xl font-bold text-red-500 mb-2">{management.length}</p>
              <p className="text-neutral-400 text-sm uppercase">Management Staff</p>
            </motion.div>
            <motion.div variants={itemVariants} className="bg-neutral-900 border border-neutral-800 p-6 rounded-lg text-center">
              <p className="text-3xl font-bold text-red-500 mb-2">{departments.length}</p>
              <p className="text-neutral-400 text-sm uppercase">Departments</p>
            </motion.div>
            <motion.div variants={itemVariants} className="bg-neutral-900 border border-neutral-800 p-6 rounded-lg text-center">
              <p className="text-3xl font-bold text-red-500 mb-2">100%</p>
              <p className="text-neutral-400 text-sm uppercase">Dedicated</p>
            </motion.div>
            <motion.div variants={itemVariants} className="bg-neutral-900 border border-neutral-800 p-6 rounded-lg text-center">
              <p className="text-3xl font-bold text-red-500 mb-2">2015</p>
              <p className="text-neutral-400 text-sm uppercase">Founded</p>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>
    </main>
  )
}
