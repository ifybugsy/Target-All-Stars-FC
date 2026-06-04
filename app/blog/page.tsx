'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowLeft, Clock, User, MessageCircle } from 'lucide-react'

export default function BlogPage() {
  const articles = [
    {
      id: 1,
      title: 'Season Recap: A Year of Triumphs',
      date: 'December 15, 2024',
      author: 'Coach Michael Davis',
      category: 'Season Review',
      excerpt:
        'Reflecting on an incredible season with historic achievements and memorable moments on the pitch.',
      image: 'from-red-600/20 to-neutral-900',
    },
    {
      id: 2,
      title: 'Youth Academy: Nurturing Tomorrow\'s Champions',
      date: 'December 10, 2024',
      author: 'Robert Chen',
      category: 'Development',
      excerpt:
        'Discover how our youth academy is developing the next generation of elite football talent.',
      image: 'from-blue-600/20 to-neutral-900',
    },
    {
      id: 3,
      title: 'Championship Victory: The Final Match Report',
      date: 'December 5, 2024',
      author: 'Sarah Johnson',
      category: 'Match Report',
      excerpt:
        'A thrilling final match that secured our position as national champions for the year.',
      image: 'from-yellow-600/20 to-neutral-900',
    },
    {
      id: 4,
      title: 'Training Insights: Building Mental Resilience',
      date: 'November 28, 2024',
      author: 'Coach Michael Davis',
      category: 'Training',
      excerpt:
        'Exploring the psychological training methods that give our players a competitive edge.',
      image: 'from-purple-600/20 to-neutral-900',
    },
    {
      id: 5,
      title: 'Community Impact: Off the Pitch',
      date: 'November 20, 2024',
      author: 'Jennifer Lee',
      category: 'Community',
      excerpt: 'How Target All Stars FC is making a difference in the local community.',
      image: 'from-green-600/20 to-neutral-900',
    },
    {
      id: 6,
      title: 'Player Spotlight: Rising Star Profile',
      date: 'November 12, 2024',
      author: 'Mark Thompson',
      category: 'Player Profile',
      excerpt: 'Meet one of our brightest talents and learn about their journey to stardom.',
      image: 'from-orange-600/20 to-neutral-900',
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
            <h1 className="text-5xl sm:text-6xl font-bold text-white mb-4">Club Blog</h1>
            <p className="text-xl text-neutral-300">
              Latest news, insights, and stories from Target All Stars FC
            </p>
          </motion.div>
        </div>
      </motion.section>

      {/* Blog Articles Grid */}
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
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {articles.map((article) => (
              <motion.div
                key={article.id}
                variants={itemVariants}
                whileHover={{ y: -5 }}
                className="bg-neutral-900 border border-neutral-800 rounded-lg overflow-hidden hover:border-red-600 transition-all cursor-pointer"
              >
                {/* Featured Image */}
                <div className={`w-full h-48 bg-gradient-to-br ${article.image}`}></div>

                {/* Article Content */}
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-red-500 text-xs font-bold uppercase">{article.category}</span>
                    <span className="text-neutral-400 text-xs flex items-center gap-1">
                      <Clock size={12} />
                      {article.date}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-3 line-clamp-2">
                    {article.title}
                  </h3>

                  <p className="text-neutral-400 text-sm mb-4 line-clamp-2">{article.excerpt}</p>

                  <div className="flex items-center justify-between pt-4 border-t border-neutral-800">
                    <div className="flex items-center gap-2 text-neutral-400 text-xs">
                      <User size={14} />
                      {article.author}
                    </div>
                    <button className="text-red-500 hover:text-red-400 transition-colors">
                      <MessageCircle size={16} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* Categories Section */}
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
            className="text-3xl font-bold text-white mb-8 text-center"
          >
            Browse by Category
          </motion.h2>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex flex-wrap gap-4 justify-center"
          >
            {['Season Review', 'Development', 'Match Report', 'Training', 'Community', 'Player Profile'].map((cat) => (
              <motion.button
                key={cat}
                variants={itemVariants}
                whileHover={{ scale: 1.05 }}
                className="bg-neutral-900 border border-neutral-800 hover:border-red-600 px-6 py-3 rounded-lg text-white font-medium transition-all"
              >
                {cat}
              </motion.button>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* Subscribe CTA */}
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
            className="text-3xl font-bold text-white mb-4"
          >
            Stay Updated
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-neutral-300 mb-6"
          >
            Subscribe to get the latest updates, match reports, and exclusive content
          </motion.p>
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-lg font-bold transition-colors"
          >
            Subscribe Now
          </motion.button>
        </div>
      </motion.section>
    </main>
  )
}
