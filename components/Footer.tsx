'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Mail, Phone, MapPin, Heart, Share2, Camera, Tv, ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'

export function Footer() {
  const currentYear = new Date().getFullYear()

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  }

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About' },
    { href: '/players', label: 'Players' },
    { href: '/gallery', label: 'Gallery' },
    { href: '/contact', label: 'Contact' },
  ]

  const socialLinks = [
    { icon: Heart, href: '#', label: 'Facebook' },
    { icon: Share2, href: '#', label: 'Twitter' },
    { icon: Camera, href: '#', label: 'Instagram' },
    { icon: Tv, href: '#', label: 'YouTube' },
  ]

  return (
    <footer className="bg-gradient-to-t from-black via-neutral-950 to-neutral-900 border-t border-neutral-800">
      {/* Main Footer Content */}
      <div className="px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-6xl mx-auto">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12"
          >
            {/* Brand Section */}
            <motion.div variants={itemVariants} className="lg:col-span-1">
              <Link href="/" className="flex items-center gap-3 mb-6">
                <Image
                  src="/logo.png"
                  alt="Target All Stars FC"
                  width={50}
                  height={50}
                  className="w-12 h-12 object-contain"
                />
                <div>
                  <p className="font-bold text-white text-lg">TARGET</p>
                  <p className="text-red-500 text-xs font-semibold">All Stars FC</p>
                </div>
              </Link>
              <p className="text-neutral-400 text-sm leading-relaxed">
                Rising together, winning forever. Building champions on and off the field.
              </p>
            </motion.div>

            {/* Quick Links */}
            <motion.div variants={itemVariants}>
              <h3 className="text-white font-bold mb-4">Quick Links</h3>
              <ul className="space-y-3">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-neutral-400 hover:text-red-500 transition-colors flex items-center gap-2 group"
                    >
                      <span className="w-1.5 h-1.5 bg-red-600 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Contact Info */}
            <motion.div variants={itemVariants}>
              <h3 className="text-white font-bold mb-4">Contact</h3>
              <div className="space-y-4">
                <a
                  href="mailto:info@targetallstars.com"
                  className="text-neutral-400 hover:text-red-500 transition-colors flex items-start gap-3 group"
                >
                  <Mail size={18} className="mt-0.5 flex-shrink-0 group-hover:text-red-500" />
                  <span>info@targetallstars.com</span>
                </a>
                <a
                  href="tel:+1234567890"
                  className="text-neutral-400 hover:text-red-500 transition-colors flex items-start gap-3 group"
                >
                  <Phone size={18} className="mt-0.5 flex-shrink-0 group-hover:text-red-500" />
                  <span>+1 (234) 567-890</span>
                </a>
                <div className="text-neutral-400 flex items-start gap-3">
                  <MapPin size={18} className="mt-0.5 flex-shrink-0" />
                  <span>123 Sports Avenue<br />Champions City, CC 12345</span>
                </div>
              </div>
            </motion.div>

            {/* Newsletter */}
            <motion.div variants={itemVariants}>
              <h3 className="text-white font-bold mb-4">Newsletter</h3>
              <p className="text-neutral-400 text-sm mb-4">
                Subscribe for updates and exclusive club news.
              </p>
              <div className="flex flex-col gap-2">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="bg-neutral-800 border border-neutral-700 rounded-lg px-4 py-2 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-red-600 transition-colors"
                />
                <button className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-semibold text-sm transition-colors flex items-center justify-center gap-2">
                  Subscribe <ArrowRight size={16} />
                </button>
              </div>
            </motion.div>
          </motion.div>

          {/* Social Links */}
          <motion.div
            variants={itemVariants}
            className="flex justify-center gap-6 mb-12 py-8 border-t border-b border-neutral-800"
          >
            {socialLinks.map((social) => {
              const Icon = social.icon
              return (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-12 h-12 bg-neutral-900 hover:bg-red-600 rounded-full flex items-center justify-center transition-all duration-300 group border border-neutral-800 hover:border-red-600"
                >
                  <Icon size={20} className="text-neutral-400 group-hover:text-white transition-colors" />
                </a>
              )
            })}
          </motion.div>

          {/* Bottom Info */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8"
          >
            <div className="text-center">
              <p className="text-2xl font-bold text-red-600 mb-1">40</p>
              <p className="text-neutral-400 text-sm">Professional Athletes</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-red-600 mb-1">15</p>
              <p className="text-neutral-400 text-sm">Nations Represented</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-red-600 mb-1">2009</p>
              <p className="text-neutral-400 text-sm">Est. Year</p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="border-t border-neutral-800 bg-black/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-neutral-500 text-sm text-center sm:text-left">
              © {currentYear} Target All Stars FC. All rights reserved.
            </p>
            <div className="flex items-center gap-6 text-neutral-500 text-sm">
              <Link href="#" className="hover:text-red-500 transition-colors">
                Privacy Policy
              </Link>
              <span className="text-neutral-700">•</span>
              <Link href="#" className="hover:text-red-500 transition-colors">
                Terms of Service
              </Link>
              <span className="text-neutral-700">•</span>
              <p>Rising Together, Winning Forever</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
