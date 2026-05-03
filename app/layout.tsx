import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Sovita',
  description: 'Your living AI persona.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ko" className="h-full">
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.css"
        />
      </head>
      <body className="h-full">{children}</body>
    </html>
  )
}
