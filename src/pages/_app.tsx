import type { AppProps } from "next/app";

import { DefaultSeo } from "next-seo";

import { ThemeProvider } from "next-themes";

import SEO from "../../next-seo.config";

import "@/styles/globals.css";

export default function App({
  Component,
  pageProps,
}: AppProps) {
  return (
    <>
      <DefaultSeo {...SEO} />

      <ThemeProvider
        attribute="class"
        defaultTheme="light"
      >
        <Component {...pageProps} />
      </ThemeProvider>
    </>
  );
}