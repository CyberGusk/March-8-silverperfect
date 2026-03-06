
"use client";

import React from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card } from '@/components/ui/card';
import { Heart, Flower, Sparkles } from 'lucide-react';

export function GreetingCard() {
  const message = "Энэхүү баярт өдрийн мэндийг хайрт Мөнгөнтөгс чамдаа хүргэе. Чи минь миний амьдралын хамгийн тод гэрэл, хамгийн нандин эрдэнэ билээ.";
  const imageUrl = PlaceHolderImages.find(img => img.id === 'silver-perfect-photo')?.imageUrl || "";

  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-12 relative z-10 flex flex-col items-center gap-8">
      <div className="text-center space-y-2 animate-in fade-in slide-in-from-top duration-1000">
        <h1 className="text-4xl md:text-6xl font-headline font-bold text-primary shimmer-text">
          Олон улсын эмэгтэйчүүдийн эрхийг хамгаалах өдөр
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground font-medium italic">
          Хайрт Мөнгөнтөгсөд зориулав
        </p>
      </div>

      <Card className="w-full overflow-hidden shadow-2xl border-none ring-1 ring-primary/10 bg-white/80 backdrop-blur-sm animate-in zoom-in fade-in duration-1000 delay-200">
        <div className="flex flex-col md:flex-row min-h-[500px]">
          {/* Photo Side */}
          <div className="relative w-full md:w-1/2 min-h-[300px] md:min-h-full overflow-hidden group">
            <Image
              src={imageUrl}
              alt="Munguntugs"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              priority
              data-ai-hint="beautiful woman portrait"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent" />
            <div className="absolute bottom-4 left-4 flex gap-2">
              <Sparkles className="text-white/80 w-5 h-5 animate-pulse" />
              <Heart className="text-white/80 w-5 h-5 animate-bounce delay-75" />
            </div>
          </div>

          {/* Content Side */}
          <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center items-center text-center space-y-8 bg-pale-blush relative">
            <div className="absolute top-4 right-4 text-primary/20">
              <Flower size={48} />
            </div>
            
            <div className="space-y-6 w-full">
              <div className="flex justify-center">
                <Heart className="text-primary w-8 h-8 fill-current" />
              </div>
              
              <div className="relative">
                <p className="text-xl md:text-2xl font-headline leading-loose text-foreground/90 animate-in fade-in duration-1000 delay-500">
                  {message}
                </p>
              </div>

              <div className="pt-8 flex flex-col items-center gap-4">
                <div className="h-px w-24 bg-primary/20" />
                <p className="text-sm font-medium text-muted-foreground uppercase tracking-widest">
                  Үүрд хайрлах нэгнээс нь
                </p>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
