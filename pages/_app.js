import "../styles/globals.css";

export default function MyApp({ Component, pageProps }) {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <Component {...pageProps} />
    </div>
  );
}
