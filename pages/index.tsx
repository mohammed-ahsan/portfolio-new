import Head from 'next/head'
import { DM_Sans, Space_Grotesk } from 'next/font/google'
import type { GetStaticProps } from 'next'
import Header from '@/components/Header'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Experience from '@/components/Experience'
import Skills from '@/components/Skills'
import Education from '@/components/Education'
import Contact from '@/components/Contact'

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
})

export default function Home() {
  return (
    <div className={`${dmSans.variable} ${spaceGrotesk.variable} min-h-screen font-sans`}>
      <Head>
        <title>Sadi | Software Engineer</title>
        <meta
          name="description"
          content="Mohammad Sadi is a software engineer building production web, mobile, backend, and agentic AI products."
        />
        <meta property="og:title" content="Sadi | Software Engineer" />
        <meta
          property="og:description"
          content="Web, mobile, backend, and agentic AI engineering by Mohammad Sadi."
        />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary" />
      </Head>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[var(--surface)] focus:p-3">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <section id="home" aria-label="Introduction">
          <Hero />
        </section>
        <About />
        <Experience />
        <Skills />
        <Education />
        <Contact />
      </main>
      <footer className="mx-auto w-[min(100%-2rem,76rem)] border-t border-[var(--border)] py-6 text-sm text-[var(--subtle)]">
        Sadi · Built with care.
      </footer>
    </div>
  )
}

export const getStaticProps: GetStaticProps = async () => ({
  props: {},
  revalidate: 86400,
})
