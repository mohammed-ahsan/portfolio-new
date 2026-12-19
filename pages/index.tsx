import Head from 'next/head'
import { Inter } from 'next/font/google'
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Skills from './components/Skills'
import Education from './components/Education'
import Contact from './components/Contact'
import BottomTabNav from './components/BottomTabNav'
import React, { useEffect, useRef, useState } from 'react'
const inter = Inter({ subsets: ['latin'] })

export default function Home() {
      const [showNav, setShowNav] = useState(false)
      const ref = useRef<HTMLDivElement>(null)

      useEffect(() => {
            const main = document.getElementById('main')
            if (!main) return
            const handleScroll = () => setShowNav(main.scrollTop > window.innerHeight * 0.75)
            main.addEventListener('scroll', handleScroll, { passive: true })
            return () => main.removeEventListener('scroll', handleScroll)
      }, [])
      
      return (
            <>
            <Head>
                  <title>Mohammad Ahsan | Software Engineer</title>
                  <meta name="description" content="Software engineer building production web, mobile, backend, automation, and agentic AI systems." />
                  <meta property="og:title" content="Mohammad Ahsan | Software Engineer" />
                  <meta property="og:description" content="Web, mobile, backend, and agentic AI engineer." />
                  <meta property="og:type" content="website" />
            </Head>
            <main className={`${inter.className} overflow-y-hidden`}>
                  <div id="main" ref={ref} className='h-screen overflow-x-hidden text-white snap-y snap-mandatory overflow-y-scroll z-0'>
                        <Header/>
                        <section className='snap-start' id="home">
                              <Hero />
                        </section>
                        <section className='snap-start' id="about">
                              <About />
                        </section>
                        <section className='snap-start' id="experience">
                              <Experience />
                        </section>
                        <section className='snap-start' id="skills">
                              <Skills />
                        </section>
                        <section className='snap-start' id="education">
                              <Education />
                        </section>
                        <section className='snap-start' id="contact">
                              <Contact />
                        </section>
                  </div>
                  <BottomTabNav visible={showNav} />
            </main>
            </>
      )
}
