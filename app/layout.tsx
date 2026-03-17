import { Oswald } from "next/font/google";
import "./globals.css"
import Header from "@/components/Header"
import Popular from "@/components/Popular"

const oswald = Oswald({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"]
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ru">
      <body className={oswald.className}>
        
        <Header />
        <Popular />

        <main>
          {children}
        </main>

      </body>
    </html>
  )
}