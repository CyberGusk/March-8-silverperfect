
"use client";

import React, { useEffect, useState } from 'react';
import { Heart } from 'lucide-react';

interface Particle {
  id: number;
  left: string;
  duration: string;
  size: number;
  delay: string;
  type: 'heart' | 'petal';
}

export function FallingParticles() {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    const count = 20;
    const newParticles: Particle[] = Array.from({ length: count }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      duration: `${15 + Math.random() * 20}s`,
      size: 10 + Math.random() * 20,
      delay: `${Math.random() * 10}s`,
      type: Math.random() > 0.5 ? 'heart' : 'petal',
    }));
    setParticles(newParticles);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {particles.map((p) => (
        <div
          key={p.id}
          className="floating-particle text-primary/20"
          style={{
            left: p.left,
            animationDuration: p.duration,
            animationDelay: p.delay,
          }}
        >
          {p.type === 'heart' ? (
            <Heart size={p.size} fill="currentColor" />
          ) : (
            <div
              className="rounded-full bg-primary/10"
              style={{
                width: p.size,
                height: p.size * 0.7,
                transform: 'rotate(45deg)',
              }}
            />
          )}
        </div>
      ))}
    </div>
  );
}
