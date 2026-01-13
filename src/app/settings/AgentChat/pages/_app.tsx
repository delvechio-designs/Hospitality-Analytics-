// import { CloudProvider } from "@/cloud/useCloud";
import type { AppProps } from "next/app";
import { CloudProvider } from "../cloud/useCloud";
import "./styles/global.css";
export default function App({ Component, pageProps }: AppProps) {
  return (
    <CloudProvider>
      <Component {...pageProps} />
    </CloudProvider>
  );}
