import type { AppProps } from 'next/app'
import '../styles/globals.css'

// expose API base URL for deployment
if (typeof window !== 'undefined') {
  // no-op, environment variables are injected at build time
}

export default function App({ Component, pageProps }: AppProps) {
  return <Component {...pageProps} />
}
