import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { title } from '@/config';
import dynamic from 'next/dynamic'
import { ToastProvider } from '@/components/common/toast';
const ThemeComponent = dynamic(() => import('../components/common/ThemeComponent'),{ ssr: false })
import './globals.scss'
import './theme.scss'
import './custom_theme.scss'

import Script from 'next/script'
const inter = Inter({ subsets: ['latin'] })

const toggleDarkMode = () => {
  document.documentElement.classList.toggle('dark-mode');
}

export const metadata: Metadata = {
  title: title,
  description: 'Tools app generated UI',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    
    <html lang="en">
      <head><script src="https://www.paypal.com/sdk/js?client-id=AaV1sJ-yFEA6WBtXhBxZV88T4SH9ETvgErc-Qj9OReDIEAA0nwad-ojYlNiyAwBAgbofoR5YgsgqjMl0&vault=true&intent=subscription" async></script></head>
      <body className={`${inter.className} w-full md:w-auto dark-card`}>
      <ToastProvider>
        <ThemeComponent>{children}</ThemeComponent>
      </ToastProvider>
      </body>
    </html>
  )
}
