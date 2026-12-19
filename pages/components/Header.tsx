import React from 'react'
import { SocialIcon } from 'react-social-icons'
import { motion } from 'framer-motion'
import { ArrowDownTrayIcon } from '@heroicons/react/24/outline'

type Props = {}

function Header({}: Props) {
  return (
    <header className='sticky top-0 p-5 flex items-start justify-between mx-auto z-20 backdrop-blur-sm bg-gray-900/50'>
      <motion.div 
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, type: "spring", stiffness: 200 }}
        className='flex flex-row items-center gap-1'
      >
        <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
          <SocialIcon 
            fgColor='gray' 
            bgColor='transparent' 
            url="https://www.linkedin.com/in/mohammed-a-883756b3/"
            className='hover:opacity-80 transition-opacity duration-300'
          />
        </motion.div>
        <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
          <SocialIcon 
            fgColor='gray' 
            bgColor='transparent' 
            url="https://github.com/mohammed-ahsan"
            className='hover:opacity-80 transition-opacity duration-300'
          />
        </motion.div>
        <a
          href='/Resume.pdf'
          download
          className='flex items-center justify-center w-12 h-12 text-zinc-400 hover:text-[#F7AB0A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F7AB0A] transition-colors duration-300'
          aria-label='Download resume'
        >
          <ArrowDownTrayIcon className='h-6 w-6' />
        </a>
      </motion.div>
      
      <a
        href='#contact'
        className='flex flex-row items-center text-gray-300 cursor-pointer gap-2 transition-transform hover:scale-105'
      >
          <SocialIcon
            network='email'
            fgColor='gray'
            bgColor='transparent'
          />
          <p className='uppercase text-sm text-gray-400 hover:text-[#F7AB0A] transition-colors duration-300'>
            Get In Touch
          </p>
      </a>
    </header>
  )
}

export default Header