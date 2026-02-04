
import Head from 'next/head';
import type { AppProps } from 'next/app';
import '../styles/globals.css';

function MyApp({ Component, pageProps }: AppProps) {
    return (
      <>
        <Head>
          <title>Optivon admin - Digital Solutions That Convert</title>
          <meta name="description" content="Growth without clarity is expensive. We fix that. Optivon builds digital systems that convert—from strategy to execution. No fluff. Just measurable outcomes." />
          <meta name="keywords" content="digital agency, web design, web development, SEO, branding, paid ads, automation, AI integration" />
          <meta property="og:title" content="Optivon admin - Digital Solutions That Convert" />
          <meta property="og:description" content="Growth without clarity is expensive. We fix that. Optivon builds digital systems that convert—from strategy to execution. No fluff. Just measurable outcomes." />
          <meta property="og:type" content="website" />
          <meta property="og:image" content="/favicon.svg" />
          <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        </Head>
        <Component {...pageProps} />
      </>
    );

}

export default MyApp
