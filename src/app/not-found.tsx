import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-dark px-6">
      <div className="text-center">
        <h1 className="text-6xl font-black text-white mb-4">404</h1>
        <h2 className="text-2xl font-bold text-accent mb-4">Page Not Found</h2>
        <p className="text-slate-400 mb-8">Sorry, the page you&apos;re looking for doesn&apos;t exist.</p>
        <Link href="/" className="inline-block px-8 py-3 bg-accent text-white font-bold uppercase hover:bg-sky-400 transition-all">
          Back Home
        </Link>
      </div>
    </div>
  );
}
