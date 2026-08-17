import type { Metadata } from 'next'

export const SITE_URL = 'https://nikhil.dev'

export const SITE_AUTHOR = {
  name: 'Nikhil Mishra',
  url: SITE_URL,
  jobTitle: 'Full-Stack Developer | AI & Backend Enthusiast',
  institution: 'Indian Institute of Information Technology Una',
  degree: 'B.Tech in Computer Science & Engineering (2025–2029)',
  github: 'https://github.com/Nikhil31102007',
  linkedin: 'http://www.linkedin.com/in/nikhil-mishra-8957s40',
  leetcode: 'https://leetcode.com/u/lllyodfronterra/',
  email: 'nikhil20073110@gmail.com',
  phone: '+91-9119996442',
}

export const SITE_META: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Nikhil Mishra — Full-Stack Developer | AI & Backend Enthusiast',
  description:
    'Personal portfolio of Nikhil Mishra. Full-Stack Developer with experience in React, Node.js, Express.js, Tailwind CSS, REST APIs, and AI integrations.',
  openGraph: {
    title: 'Nikhil Mishra — Full-Stack Developer',
    description:
      'Personal portfolio of Nikhil Mishra. Full-Stack Developer with experience in React, Node.js, Express.js, Tailwind CSS, REST APIs, and AI integrations.',
    url: SITE_URL,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nikhil Mishra — Full-Stack Developer',
    description:
      'Personal portfolio of Nikhil Mishra. Full-Stack Developer with experience in React, Node.js, Express.js, Tailwind CSS, REST APIs, and AI integrations.',
  },
  robots: { index: true, follow: true },
  alternates: { canonical: SITE_URL },
}

export const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: SITE_AUTHOR.name,
  url: SITE_AUTHOR.url,
  jobTitle: SITE_AUTHOR.jobTitle,
  sameAs: [SITE_AUTHOR.github, SITE_AUTHOR.linkedin, SITE_AUTHOR.leetcode],
}
