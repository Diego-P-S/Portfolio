import "slick-carousel/slick/slick.css"
import "slick-carousel/slick/slick-theme.css"
import "./globals.css"
import type { Metadata } from "next"
import type { ReactNode } from "react"
import { Montserrat } from "next/font/google"
import { Providers } from "./providers"

const montserrat = Montserrat({ subsets: ["latin"] })

const title = "Diego Santos — Software Tester & Front-End Developer"
const description =
    "Software Tester on safety-critical medical devices and Front-End Developer (React, Next.js, React Native) based in Perth, Australia."

export const metadata: Metadata = {
    metadataBase: new URL("https://www.diegosantos.com.au"),
    title,
    description,
    alternates: { canonical: "/" },
    openGraph: {
        type: "website",
        url: "https://www.diegosantos.com.au",
        title,
        description,
        siteName: "Diego Santos",
        images: [{ url: "/icons/Profile/MeWithBorder.jpeg", alt: "Diego Santos" }],
    },
    twitter: { card: "summary", title, description, images: ["/icons/Profile/MeWithBorder.jpeg"] },
    icons: { icon: [{ type: "image/svg+xml", url: "/icons/DiegoLogo.svg" }] },
}

export default function RootLayout({ children }: { children: ReactNode }) {
    return (
        <html lang="en">
            <body className={montserrat.className}>
                <Providers>{children}</Providers>
            </body>
        </html>
    )
}
