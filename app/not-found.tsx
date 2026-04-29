import Link from "next/link";
import Header from "@/app/components/Header";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-950 via-gray-900 to-gray-950 text-white flex flex-col">
      <Header />
      <div className="flex-grow flex items-center justify-center px-6">
        <div className="text-center">
          <div className="text-8xl mb-6">🎴</div>
          <h1 className="text-6xl font-black mb-4">
            Card Not <span className="bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">Found</span>
          </h1>
          <p className="text-gray-400 text-2xl mb-8 max-w-2xl mx-auto leading-relaxed">
            We couldn't find the card you're looking for. Make sure you've added it to Sanity Studio!
          </p>
          <Link
            href="/"
            className="inline-block px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 rounded-xl font-bold text-lg transition-all duration-200 hover:shadow-lg hover:shadow-blue-500/40"
          >
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}

