import { Archivo, DM_Sans, Geist, Geist_Mono, Inter } from "next/font/google";
import './globals.css';
import { createTheme, MantineProvider } from "@mantine/core";
import '@mantine/core/styles.css';
import '@mantine/dates/styles.css';
import { ThemeProvider } from "@/contexts/ThemeContext";
import { Toaster } from "react-hot-toast";
import UserProvider from "@/contexts/UserContext";
import LoaderProvider from "@/contexts/LoaderContext";
import { MotionProvider } from "@/contexts/MotionProvider";
import MotionWrapper from "@/contexts/MotionWrapper";
import { DEFAULT_META_DESCRIPTION, DEFAULT_META_KEYWORDS } from "@/lib/site-content";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

/** Public marketing site typeface (scoped via `.site-shell`). */
const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

/** Display face for public-site h1/h2 (see `.site-shell` rules in globals.css). */
const archivo = Archivo({
  variable: "--font-display",
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

/** Brand charcoal scale (light → dark). Mantine uses index 6 for filled UI. */
const charcoal = [
  "#f6f5f4",
  "#ebe9e6",
  "#d8d4cf",
  "#b3ada6",
  "#847d76",
  "#5c5651",
  "#26231f",
  "#1c1a17",
  "#141210",
  "#0d0c0b",
] as const;

/* Historical names kept so existing color="brandPurple" / "brandOrange" props
   keep working — both now resolve to the brand charcoal scale. */
const brandPurple = charcoal;
const brandOrange = charcoal;

const theme = createTheme({
    primaryColor: "brandPurple",
    colors: {
        brandPurple,
        brandOrange,
    },
    fontFamily: `var(--font-geist), var(--font-dm-sans), sans-serif`,
    fontFamilyMonospace: `var(--font-geist-mono), monospace`,
    /* Compact density: smaller type, tighter spacing, softer radius */
    defaultRadius: "md",
    fontSizes: {
        xs: "0.6875rem", /* 11px */
        sm: "0.8125rem", /* 13px */
        md: "0.875rem", /* 14px */
        lg: "1rem", /* 16px */
        xl: "1.125rem", /* 18px */
    },
    spacing: {
        xs: "0.5rem",
        sm: "0.75rem",
        md: "1rem",
        lg: "1.25rem",
        xl: "1.75rem",
    },
    radius: {
        xs: "0.375rem",
        sm: "0.5rem",
        md: "0.625rem", /* 10px */
        lg: "0.875rem",
        xl: "1rem",
    },
    breakpoints: {
        xs: "30em",
        sm: "48em",
        md: "64em",
        lg: "74em",
        xl: "90em",
    },
});

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en" className={`${dmSans.variable} ${inter.variable} ${geist.variable} ${archivo.variable} ${geistMono.variable}`}>
            <head>
                <link rel="icon" type="image/png" sizes="32x32" href="/images/logo2.png" />

                <meta name="description" content={DEFAULT_META_DESCRIPTION} />
                <meta name="keywords" content={DEFAULT_META_KEYWORDS} />
            </head>
            <body className={`${dmSans.variable} ${inter.variable} ${geist.variable} ${geistMono.variable} font-sans antialiased`}>

                <MantineProvider theme={theme} defaultColorScheme="light">
                    <LoaderProvider>
                        <UserProvider>
                            <ThemeProvider>
                                <MotionProvider>
                                    <MotionWrapper>
                                        {children}
                                    </MotionWrapper>
                                </MotionProvider>
                            </ThemeProvider>
                        </UserProvider>
                    </LoaderProvider>
                </MantineProvider>
                <Toaster position="top-center" reverseOrder={false} />
            </body>
        </html>
    );
}