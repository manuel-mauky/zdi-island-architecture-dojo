import type { Metadata } from "next"
import "./styles.css"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Fictional Product Landing Page",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body>
        <header className="full-bleed">
          <nav>
            <h1>
              <Link href="/">Fictional Product</Link>
            </h1>
            <Link href="/documentation">Documentation</Link>
            <Link href="/blog">Blog</Link>
            <Link href="/sign-in">Sign In</Link>
          </nav>
        </header>
        <main>{children}</main>
        <footer className="full-bleed">Legal info</footer>
      </body>
    </html>
  )
}
