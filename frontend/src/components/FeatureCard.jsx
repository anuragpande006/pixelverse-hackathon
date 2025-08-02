// src/components/FeatureCard.jsx
import React from 'react';
import clsx from 'clsx';

const FeatureCard = ({ title, subtitle, desc, gradientClass }) => (
  <article
    className={clsx(
      'relative overflow-hidden rounded-2xl p-6 md:p-8 bg-gray-900/50 backdrop-blur-md border border-white/10',
      'hover:border-purple-400/50 hover:scale-105 transition-all duration-300',
      gradientClass
    )}
  >
    <h3 className="text-xl md:text-2xl font-bold text-white mb-2">{title}</h3>
    <p className="text-sm uppercase tracking-wide text-purple-400 font-semibold mb-3">{subtitle}</p>
    <p className="text-purple-200 leading-relaxed text-sm md:text-base">{desc}</p>
  </article>
);

export default FeatureCard;
