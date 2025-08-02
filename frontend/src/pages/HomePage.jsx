import React from 'react';
import Button from '../components/Button';
import FeatureCard from '../components/FeatureCard';

const features = [
  {
    title: 'COSMIC DESIGN',
    subtitle: 'Next-Gen Aesthetics',
    desc: 'Revolutionary user interfaces that transcend digital boundaries',
    gradient: 'from-purple-600/20 via-transparent to-transparent',
  },
  {
    title: 'LIGHTNING FAST',
    subtitle: 'Optimized Performance',
    desc: 'Cutting-edge technology stack for maximum efficiency',
    gradient: 'from-pink-600/20 via-transparent to-transparent',
  },
  {
    title: 'PRECISION BUILT',
    subtitle: 'Attention to Detail',
    desc: 'Every pixel crafted with cosmic precision and care',
    gradient: 'from-blue-600/20 via-transparent to-transparent',
  },
];

const HomePage = () => (
  <main className="min-h-screen bg-gradient-to-br from-violet-800 via-purple-700 to-indigo-800 text-white flex flex-col">
    {/* ───────── NAVBAR ───────── */}
    <header className="sticky top-0 z-40 bg-gradient-to-b from-black/70 to-transparent backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <h1 className="text-lg font-extrabold tracking-widest">
          PIXEL<span className="text-pink-400">VERSE</span>
        </h1>
        <nav className="hidden md:flex space-x-8 text-sm font-semibold uppercase">
          {['Launchpad', 'Missions', 'Crew', 'Constellations', 'Signal Earth'].map(
            (item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-pink-400">
                {item}
              </a>
            )
          )}
        </nav>
        {/* Mobile menu button could go here */}
      </div>
    </header>

    {/* ───────── HERO ───────── */}
    <section className="relative flex flex-1 flex-col items-center justify-center text-center px-6">
      <h2 className="text-5xl md:text-6xl font-extrabold tracking-tight leading-tight">
        THE COSMIC DIGITAL ODYSSEY AWAITS
      </h2>
      <p className="mt-4 max-w-xl text-purple-200">
        Journey beyond the stars with interfaces, interactions, and engineering
        crafted for the next frontier.
      </p>
      <div className="mt-10 flex flex-col sm:flex-row gap-6">
        <Button size="lg" icon="🚀">
          Launch Missions
        </Button>
        <Button type="secondary" size="lg" icon="🧑‍🚀">
          Meet the Crew
        </Button>
      </div>
    </section>

    {/* ───────── FEATURES ───────── */}
    <section id="features" className="py-20 bg-transparent">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 md:grid-cols-3">
        {features.map((f) => (
          <FeatureCard key={f.title} {...f} />
        ))}
      </div>
    </section>

    {/* ───────── FOOTER ───────── */}
    <footer className="mt-auto py-6 text-center text-xs text-purple-300/60">
      © {new Date().getFullYear()} Pixelverse. All rights reserved.
    </footer>
  </main>
);

export default HomePage;
