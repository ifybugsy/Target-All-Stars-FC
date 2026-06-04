'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowLeft, Trophy, Target, Zap, Heart, Award } from 'lucide-react'
import { useState } from 'react'

export default function PlayersPage() {
  const [expandedPlayer, setExpandedPlayer] = useState(null)

  const allPlayers = [
    { name: 'Alex Johnson', position: 'Forward', number: 9, nationality: 'USA', state: 'California', joinedYear: 2018, height: '6\'1"', weight: '187 lbs', appearances: 156, goals: 48 },
    { name: 'Marcus Silva', position: 'Midfielder', number: 7, nationality: 'Brazil', state: 'São Paulo', joinedYear: 2019, height: '5\'11"', weight: '172 lbs', appearances: 142, goals: 18 },
    { name: 'David Chen', position: 'Defender', number: 4, nationality: 'China', state: 'Beijing', joinedYear: 2020, height: '6\'0"', weight: '189 lbs', appearances: 128, goals: 2 },
    { name: 'James Wilson', position: 'Goalkeeper', number: 1, nationality: 'UK', state: 'England', joinedYear: 2015, height: '6\'3"', weight: '198 lbs', appearances: 201, goals: 0 },
    { name: 'Pedro Santos', position: 'Forward', number: 10, nationality: 'Portugal', state: 'Lisbon', joinedYear: 2017, height: '5\'10"', weight: '168 lbs', appearances: 167, goals: 52 },
    { name: 'Liam O\'Connor', position: 'Midfielder', number: 8, nationality: 'Ireland', state: 'Dublin', joinedYear: 2021, height: '5\'9"', weight: '165 lbs', appearances: 94, goals: 12 },
    { name: 'Sophie Laurent', position: 'Defender', number: 5, nationality: 'France', state: 'Paris', joinedYear: 2022, height: '5\'8"', weight: '158 lbs', appearances: 76, goals: 3 },
    { name: 'Juan Rodriguez', position: 'Forward', number: 11, nationality: 'Spain', state: 'Madrid', joinedYear: 2023, height: '5\'11"', weight: '171 lbs', appearances: 45, goals: 14 },
    { name: 'Ahmed Hassan', position: 'Midfielder', number: 6, nationality: 'Egypt', state: 'Cairo', joinedYear: 2022, height: '5\'10"', weight: '170 lbs', appearances: 82, goals: 9 },
    { name: 'Bruno Costa', position: 'Defender', number: 3, nationality: 'Brazil', state: 'Rio de Janeiro', joinedYear: 2020, height: '6\'1"', weight: '191 lbs', appearances: 134, goals: 5 },
    { name: 'Yuki Tanaka', position: 'Forward', number: 14, nationality: 'Japan', state: 'Tokyo', joinedYear: 2021, height: '5\'8"', weight: '160 lbs', appearances: 98, goals: 31 },
    { name: 'Christian Bauer', position: 'Midfielder', number: 12, nationality: 'Germany', state: 'Berlin', joinedYear: 2019, height: '5\'11"', weight: '173 lbs', appearances: 145, goals: 21 },
    { name: 'Giulia Romano', position: 'Defender', number: 2, nationality: 'Italy', state: 'Rome', joinedYear: 2018, height: '5\'9"', weight: '162 lbs', appearances: 158, goals: 4 },
    { name: 'Oscar Gómez', position: 'Goalkeeper', number: 23, nationality: 'Mexico', state: 'Mexico City', joinedYear: 2022, height: '6\'2"', weight: '194 lbs', appearances: 65, goals: 0 },
    { name: 'Arjun Patel', position: 'Midfielder', number: 15, nationality: 'India', state: 'Mumbai', joinedYear: 2023, height: '5\'10"', weight: '168 lbs', appearances: 32, goals: 4 },
    { name: 'Marta Oliveira', position: 'Forward', number: 16, nationality: 'Brazil', state: 'Brasília', joinedYear: 2021, height: '5\'7"', weight: '155 lbs', appearances: 105, goals: 38 },
    { name: 'Lucas Silva', position: 'Defender', number: 17, nationality: 'Brazil', state: 'Salvador', joinedYear: 2020, height: '6\'0"', weight: '185 lbs', appearances: 121, goals: 6 },
    { name: 'Niklas Ström', position: 'Midfielder', number: 18, nationality: 'Sweden', state: 'Stockholm', joinedYear: 2022, height: '5\'11"', weight: '174 lbs', appearances: 71, goals: 13 },
    { name: 'Tomás Fernández', position: 'Forward', number: 19, nationality: 'Argentina', state: 'Buenos Aires', joinedYear: 2023, height: '5\'10"', weight: '169 lbs', appearances: 28, goals: 11 },
    { name: 'Emma Thompson', position: 'Defender', number: 20, nationality: 'USA', state: 'Texas', joinedYear: 2021, height: '5\'8"', weight: '160 lbs', appearances: 102, goals: 2 },
    { name: 'Rafael Martins', position: 'Midfielder', number: 21, nationality: 'Portugal', state: 'Porto', joinedYear: 2020, height: '5\'9"', weight: '167 lbs', appearances: 118, goals: 15 },
    { name: 'Sophia König', position: 'Forward', number: 22, nationality: 'Germany', state: 'Munich', joinedYear: 2019, height: '5\'9"', weight: '161 lbs', appearances: 137, goals: 44 },
    { name: 'Ivan Popov', position: 'Goalkeeper', number: 24, nationality: 'Russia', state: 'Moscow', joinedYear: 2020, height: '6\'4"', weight: '202 lbs', appearances: 119, goals: 0 },
    { name: 'Carlos Mendez', position: 'Defender', number: 25, nationality: 'Colombia', state: 'Bogotá', joinedYear: 2022, height: '5\'11"', weight: '176 lbs', appearances: 67, goals: 1 },
    { name: 'Hee-jun Park', position: 'Midfielder', number: 26, nationality: 'South Korea', state: 'Seoul', joinedYear: 2021, height: '5\'10"', weight: '170 lbs', appearances: 91, goals: 11 },
    { name: 'Lisa Müller', position: 'Forward', number: 27, nationality: 'Switzerland', state: 'Zurich', joinedYear: 2023, height: '5\'7"', weight: '153 lbs', appearances: 34, goals: 9 },
    { name: 'Dimitri Petrov', position: 'Defender', number: 28, nationality: 'Russia', state: 'Saint Petersburg', joinedYear: 2021, height: '6\'1"', weight: '190 lbs', appearances: 96, goals: 3 },
    { name: 'Lorenzo Rossi', position: 'Midfielder', number: 29, nationality: 'Italy', state: 'Milan', joinedYear: 2019, height: '5\'10"', weight: '171 lbs', appearances: 143, goals: 19 },
    { name: 'Aisha Okafor', position: 'Forward', number: 30, nationality: 'Nigeria', state: 'Lagos', joinedYear: 2022, height: '5\'8"', weight: '159 lbs', appearances: 64, goals: 21 },
    { name: 'Andres Reyes', position: 'Defender', number: 31, nationality: 'Venezuela', state: 'Caracas', joinedYear: 2021, height: '6\'0"', weight: '188 lbs', appearances: 97, goals: 2 },
    { name: 'Ella Bergström', position: 'Goalkeeper', number: 32, nationality: 'Sweden', state: 'Gothenburg', joinedYear: 2023, height: '6\'1"', weight: '189 lbs', appearances: 18, goals: 0 },
    { name: 'Karim Al-Rashid', position: 'Midfielder', number: 33, nationality: 'Saudi Arabia', state: 'Riyadh', joinedYear: 2022, height: '5\'11"', weight: '175 lbs', appearances: 58, goals: 7 },
    { name: 'Natalia Kowalski', position: 'Forward', number: 34, nationality: 'Poland', state: 'Warsaw', joinedYear: 2021, height: '5\'7"', weight: '154 lbs', appearances: 106, goals: 34 },
    { name: 'Daniel Kuznetsov', position: 'Defender', number: 35, nationality: 'Russia', state: 'Kazan', joinedYear: 2020, height: '6\'2"', weight: '195 lbs', appearances: 124, goals: 4 },
    { name: 'Mei Chen', position: 'Midfielder', number: 36, nationality: 'Taiwan', state: 'Taipei', joinedYear: 2023, height: '5\'6"', weight: '151 lbs', appearances: 22, goals: 3 },
    { name: 'Alejandro Castro', position: 'Forward', number: 37, nationality: 'Chile', state: 'Santiago', joinedYear: 2020, height: '5\'9"', weight: '166 lbs', appearances: 127, goals: 39 },
    { name: 'Viktor Svensson', position: 'Defender', number: 38, nationality: 'Sweden', state: 'Malmö', joinedYear: 2022, height: '6\'0"', weight: '186 lbs', appearances: 76, goals: 1 },
    { name: 'Priya Sharma', position: 'Midfielder', number: 39, nationality: 'India', state: 'Delhi', joinedYear: 2020, height: '5\'6"', weight: '150 lbs', appearances: 113, goals: 16 },
    { name: 'Felipe Gomes', position: 'Goalkeeper', number: 40, nationality: 'Brazil', state: 'Recife', joinedYear: 2019, height: '6\'3"', weight: '199 lbs', appearances: 148, goals: 0 },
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

  const isExpanded = (playerNum) => expandedPlayer?.number === playerNum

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
            <h1 className="text-5xl sm:text-6xl font-bold text-white mb-4">Our Squad</h1>
            <p className="text-xl text-neutral-300">
              Meet the talented athletes who make Target All Stars FC champions
            </p>
          </motion.div>
        </div>
      </motion.section>

      {/* Players Grid */}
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
            {allPlayers.map((player) => (
              <motion.div
                key={player.number}
                variants={itemVariants}
                whileHover={{ y: -8 }}
                className="bg-gradient-to-br from-neutral-900 to-neutral-950 border border-neutral-800 rounded-lg overflow-hidden hover:border-red-600 transition-all cursor-pointer group"
              >
              <motion.div
                onClick={() => setExpandedPlayer(isExpanded(player.number) ? null : player)}
                className="cursor-pointer"
              >
                  {/* Jersey Number */}
                  <div className="w-full h-32 bg-gradient-to-br from-red-600/30 to-neutral-900 flex items-center justify-center relative overflow-hidden group-hover:from-red-600/50 transition-all">
                    <div className="absolute inset-0 opacity-10 group-hover:opacity-20 transition-opacity">
                      <Target className="w-full h-full text-red-600" />
                    </div>
                    <span className="text-6xl font-bold text-neutral-700 group-hover:text-red-500 relative z-10 transition-colors">{player.number}</span>
                  </div>

                  {/* Player Info */}
                  <div className="p-4">
                    <h3 className="text-lg font-bold text-white mb-1 group-hover:text-red-400 transition-colors">{player.name}</h3>
                    <p className="text-red-400 font-semibold text-sm mb-3">{player.position}</p>

                    <div className="space-y-1 text-xs text-neutral-400">
                      <div className="flex justify-between">
                        <span>Nationality:</span>
                        <span className="text-white">{player.nationality}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>State:</span>
                        <span className="text-white">{player.state}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Joined:</span>
                        <span className="text-white">{player.joinedYear}</span>
                      </div>
                    </div>

                    {/* Expanded Details */}
                    {isExpanded(player.number) && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3 }}
                        className="mt-4 pt-4 border-t border-neutral-700 space-y-3"
                      >
                        <div className="space-y-2">
                          <div className="flex justify-between text-xs">
                            <span className="text-neutral-400">Height:</span>
                            <span className="text-white font-semibold">{player.height}</span>
                          </div>
                          <div className="flex justify-between text-xs">
                            <span className="text-neutral-400">Weight:</span>
                            <span className="text-white font-semibold">{player.weight}</span>
                          </div>
                          <div className="flex justify-between text-xs">
                            <span className="text-neutral-400">Appearances:</span>
                            <span className="text-red-500 font-bold">{player.appearances}</span>
                          </div>
                          <div className="flex justify-between text-xs">
                            <span className="text-neutral-400">Goals:</span>
                            <span className="text-red-500 font-bold">{player.goals}</span>
                          </div>
                        </div>

                        <div className="bg-neutral-800/50 p-3 rounded border border-neutral-700">
                          <div className="flex items-center justify-between mb-2">
                            <p className="text-xs font-semibold text-neutral-300">Overall Rating</p>
                            <Heart size={16} className="text-red-500" />
                          </div>
                          <div className="w-full bg-neutral-700 rounded-full h-2 overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${Math.min((player.appearances / 2 + player.goals / 2), 100)}%` }}
                              transition={{ delay: 0.1, duration: 0.8 }}
                              className="bg-gradient-to-r from-red-600 to-red-500 h-full rounded-full"
                            />
                          </div>
                        </div>

                        <button className="w-full py-2 bg-red-600 hover:bg-red-700 text-white text-xs font-bold rounded transition-colors">
                          Close
                        </button>
                      </motion.div>
                    )}

                    {/* Click hint */}
                    {!isExpanded(player.number) && (
                      <div className="mt-3 pt-3 border-t border-neutral-700 text-center text-xs text-red-500 opacity-0 group-hover:opacity-100 transition-opacity">
                        Click for more details
                      </div>
                    )}
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* Stats Section */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="py-20 px-4 sm:px-6 lg:px-8 bg-neutral-950/50"
      >
        <div className="max-w-4xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-white mb-12 text-center"
          >
            Squad Statistics
          </motion.h2>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6"
          >
            <motion.div variants={itemVariants} className="bg-neutral-900 border border-neutral-800 p-6 rounded-lg text-center">
              <p className="text-3xl font-bold text-red-500 mb-2">{allPlayers.length}</p>
              <p className="text-neutral-400 text-sm uppercase">Total Players</p>
            </motion.div>
            <motion.div variants={itemVariants} className="bg-neutral-900 border border-neutral-800 p-6 rounded-lg text-center">
              <p className="text-3xl font-bold text-red-500 mb-2">6</p>
              <p className="text-neutral-400 text-sm uppercase">Positions</p>
            </motion.div>
            <motion.div variants={itemVariants} className="bg-neutral-900 border border-neutral-800 p-6 rounded-lg text-center">
              <p className="text-3xl font-bold text-red-500 mb-2">15</p>
              <p className="text-neutral-400 text-sm uppercase">Nations</p>
            </motion.div>
            <motion.div variants={itemVariants} className="bg-neutral-900 border border-neutral-800 p-6 rounded-lg text-center">
              <p className="text-3xl font-bold text-red-500 mb-2">8.5</p>
              <p className="text-neutral-400 text-sm uppercase">Avg Years</p>
            </motion.div>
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
            Interested in Joining Our Team?
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <Link
              href="/contact"
              className="inline-block bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-lg font-bold transition-colors"
            >
              Get In Touch
            </Link>
          </motion.div>
        </div>
      </motion.section>
    </main>
  )
}
