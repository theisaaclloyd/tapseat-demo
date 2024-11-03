import React from "react";
import Link from "next/link";
import { ArrowRight, Smartphone, Zap, Users } from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Hero Section */}
      <div className="relative">
        {/* Gradient Orb */}
        <div className="absolute top-[-20%] right-[-10%] w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[100px] pointer-events-none" />

        {/* Content */}
        <div className="max-w-5xl mx-auto px-8 pt-20 pb-32">
          <nav className="flex justify-between items-center mb-20">
            <div className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-blue-600 text-transparent bg-clip-text">
              TapSeat
            </div>
            <Link
              href="/event/pitch"
              className="px-4 py-2 rounded-full bg-gray-800 hover:bg-gray-700 transition-colors flex items-center gap-2 text-sm"
            >
              View Demo <ArrowRight className="w-4 h-4" />
            </Link>
          </nav>

          <div className="relative z-10">
            <h1 className="text-6xl font-bold mb-6">
              The Future of
              <span className="block bg-gradient-to-r from-blue-400 to-blue-600 text-transparent bg-clip-text">
                Event Seating
              </span>
            </h1>
            <p className="text-gray-400 text-xl max-w-2xl mb-12">
              Experience seamless real-time seat management with TapSeat. Simply
              tap your phone to claim your spot.
            </p>

            <Link
              href="/event/pitch"
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 transition-colors px-8 py-4 rounded-xl text-lg font-semibold"
            >
              Experience The Pitch
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="border-t border-gray-800">
        <div className="max-w-5xl mx-auto px-8 py-20">
          <div className="grid grid-cols-3 gap-8">
            <div className="p-6 rounded-xl bg-gray-800/50 backdrop-blur-sm">
              <div className="w-12 h-12 rounded-full bg-blue-600/20 flex items-center justify-center mb-4">
                <Smartphone className="w-6 h-6 text-blue-400" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Tap to Claim</h3>
              <p className="text-gray-400">
                Simply tap your phone on any seat to instantly claim it. No apps
                required.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-gray-800/50 backdrop-blur-sm">
              <div className="w-12 h-12 rounded-full bg-blue-600/20 flex items-center justify-center mb-4">
                <Zap className="w-6 h-6 text-blue-400" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Real-time Updates</h3>
              <p className="text-gray-400">
                Watch seats update instantly across all devices as they&apos;re
                claimed or vacated.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-gray-800/50 backdrop-blur-sm">
              <div className="w-12 h-12 rounded-full bg-blue-600/20 flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-blue-400" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Event Ready</h3>
              <p className="text-gray-400">
                Perfect for conferences, theaters, stadiums, and any event with
                assigned seating.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
