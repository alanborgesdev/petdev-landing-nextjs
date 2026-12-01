import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { AosInit } from "./_components/aos-init";
import "./globals.css";

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

export const metadata: Metadata = {
    title: "Pet Shop Dev | Landing page para pet shop",
    description:
        "Landing page fictícia de um pet shop, com serviços, depoimentos e contato pelo WhatsApp, feita com Next.js.",
    openGraph: {
        title: "Pet Shop Dev",
        description: "Landing page fictícia de um pet shop feita com Next.js.",
        type: "website",
        locale: "pt_BR",
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="pt-BR">
            <body
                className={`${geistSans.variable} ${geistMono.variable} antialiased`}
            >
                {children}
                <AosInit />
            </body>
        </html>
    );
}
