import type { AppProps } from "next/app";
import "@/lib/setupLogging"; // make sure this runs at startup

export default function MyApp({ Component, pageProps }: AppProps) {
    return <Component {...pageProps} />;
}
