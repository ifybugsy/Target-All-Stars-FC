'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, X, Play, ZoomIn, Trash2, Download } from 'lucide-react'
import { useState } from 'react'

interface GalleryItem {
  id: string
  type: 'image' | 'video'
  url: string
  thumbnail?: string
  name: string
  uploadedAt: Date
}

export default function GalleryPage() {
  const [items, setItems] = useState<GalleryItem[]>([
    {
      id: '1',
      type: 'image',
      url: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=500&h=500&fit=crop',
      name: 'Team Training',
      uploadedAt: new Date('2024-05-15'),
    },
    {
      id: '2',
      type: 'image',
      url: 'https://images.unsplash.com/photo-1560088014-8785e5aff579?w=500&h=500&fit=crop',
      name: 'Championship Match',
      uploadedAt: new Date('2024-05-10'),
    },
    {
      id: '3',
      type: 'image',
      url: 'https://images.unsplash.com/photo-1552308995-5658abf46df3?w=500&h=500&fit=crop',
      name: 'Victory Celebration',
      uploadedAt: new Date('2024-05-08'),
    },
    {
      id: '4',
      type: 'image',
      url: 'https://images.unsplash.com/photo-1518611505868-48510c2e2e3f?w=500&h=500&fit=crop',
      name: 'Team Spirit',
      uploadedAt: new Date('2024-05-05'),
    },
    {
      id: '5',
      type: 'image',
      url: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=500&h=500&fit=crop',
      name: 'Action Shot',
      uploadedAt: new Date('2024-04-28'),
    },
    {
      id: '6',
      type: 'image',
      url: 'https://images.unsplash.com/photo-1611339555312-e607c04352fd?w=500&h=500&fit=crop',
      name: 'Stadium View',
      uploadedAt: new Date('2024-04-20'),
    },
  ])

  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null)
  const [filter, setFilter] = useState<'all' | 'images' | 'videos'>('all')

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

  const filteredItems = items.filter((item) => {
    if (filter === 'all') return true
    if (filter === 'images') return item.type === 'image'
    if (filter === 'videos') return item.type === 'video'
    return true
  })

  const handleDeleteItem = (id: string) => {
    setItems(items.filter((item) => item.id !== id))
    if (selectedItem?.id === id) setSelectedItem(null)
  }

  const handleDownload = (item: GalleryItem) => {
    const link = document.createElement('a')
    link.href = item.url
    link.download = item.name
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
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
            href="/trophies"
            className="inline-flex items-center gap-2 text-red-500 hover:text-red-400 mb-8 transition-colors"
          >
            <ArrowLeft size={20} />
            Back to Trophies
          </Link>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-5xl sm:text-6xl font-bold text-white mb-4">Gallery</h1>
            <p className="text-xl text-neutral-300">
              Memorable moments from Target All Stars FC
            </p>
          </motion.div>
        </div>
      </motion.section>

      {/* Filter Section */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="py-12 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-wrap gap-4 mb-12">
            <button
              onClick={() => setFilter('all')}
              className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                filter === 'all'
                  ? 'bg-red-600 text-white'
                  : 'bg-neutral-900 text-neutral-300 hover:bg-neutral-800'
              }`}
            >
              All ({items.length})
            </button>
            <button
              onClick={() => setFilter('images')}
              className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                filter === 'images'
                  ? 'bg-red-600 text-white'
                  : 'bg-neutral-900 text-neutral-300 hover:bg-neutral-800'
              }`}
            >
              Images ({items.filter((i) => i.type === 'image').length})
            </button>
            <button
              onClick={() => setFilter('videos')}
              className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                filter === 'videos'
                  ? 'bg-red-600 text-white'
                  : 'bg-neutral-900 text-neutral-300 hover:bg-neutral-800'
              }`}
            >
              Videos ({items.filter((i) => i.type === 'video').length})
            </button>
          </div>

          {/* Gallery Grid */}
          {filteredItems.length > 0 ? (
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filteredItems.map((item) => (
                <motion.div
                  key={item.id}
                  variants={itemVariants}
                  whileHover={{ y: -8 }}
                  className="group relative h-64 rounded-lg overflow-hidden bg-neutral-900 border border-neutral-800 hover:border-red-600 transition-all cursor-pointer"
                  onClick={() => setSelectedItem(item)}
                >
                  {/* Thumbnail */}
                  {item.type === 'image' ? (
                    <Image
                      src={item.url}
                      alt={item.name}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-neutral-800 to-neutral-900 flex items-center justify-center">
                      <video
                        src={item.url}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                    </div>
                  )}

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-all flex items-center justify-center opacity-0 group-hover:opacity-100">
                    {item.type === 'image' ? (
                      <ZoomIn size={40} className="text-white" />
                    ) : (
                      <Play size={40} className="text-white" />
                    )}
                  </div>

                  {/* Type Badge */}
                  <div className="absolute top-2 right-2 bg-red-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
                    {item.type === 'image' ? 'Image' : 'Video'}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="text-center py-20"
            >
              <p className="text-2xl font-bold text-white mb-4">No media found</p>
              <p className="text-neutral-400">Gallery is currently being updated with new content</p>
            </motion.div>
          )}
        </div>
      </motion.section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedItem(null)}
            className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl max-h-[90vh] bg-neutral-900 rounded-xl overflow-hidden border border-neutral-800"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedItem(null)}
                className="absolute top-4 right-4 z-10 bg-red-600 hover:bg-red-700 p-3 rounded-full transition-colors"
              >
                <X size={24} className="text-white" />
              </button>

              {/* Media Display */}
              <div className="relative w-full h-[70vh] bg-black flex items-center justify-center">
                {selectedItem.type === 'image' ? (
                  <Image
                    src={selectedItem.url}
                    alt={selectedItem.name}
                    fill
                    className="object-contain"
                  />
                ) : (
                  <video
                    src={selectedItem.url}
                    controls
                    autoPlay
                    className="w-full h-full object-contain"
                  />
                )}
              </div>

              {/* Info Section */}
              <div className="bg-neutral-900 p-6 border-t border-neutral-800">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-white mb-1">{selectedItem.name}</h3>
                    <p className="text-neutral-400 text-sm">
                      Uploaded on {selectedItem.uploadedAt.toLocaleDateString()}
                    </p>
                  </div>
                  <div className="bg-red-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {selectedItem.type === 'image' ? 'Image' : 'Video'}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <button
                    onClick={() => handleDownload(selectedItem)}
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2"
                  >
                    <Download size={18} />
                    Download
                  </button>
                  <button
                    onClick={() => {
                      handleDeleteItem(selectedItem.id)
                      setSelectedItem(null)
                    }}
                    className="flex-1 bg-red-600 hover:bg-red-700 text-white py-2 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2"
                  >
                    <Trash2 size={18} />
                    Delete
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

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
            Experience Our Club
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-neutral-300 text-lg mb-8"
          >
            Browse our collection of memorable moments from Target All Stars FC. Contact us to learn how to be part of our growing family.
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
