"use client";

import React from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card } from '@/components/ui/card';
import { Heart, Flower } from 'lucide-react';

export function GreetingCard() {
  const imageUrl = PlaceHolderImages.find(img => img.id === 'silver-perfect-photo')?.imageUrl || "https://gifdb.com/images/high/cute-cat-with-pink-rose-6q55f5ffvw6g0j04.gif";

  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-8 relative z-10 flex flex-col items-center gap-8">
      <div className="text-center space-y-2 animate-in fade-in slide-in-from-top duration-1000">
        <h1 className="text-4xl md:text-6xl font-headline font-bold text-primary shimmer-text">
          Олон улсын эмэгтэйчүүдийн эрхийг хамгаалах өдөр
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground font-medium italic">
          Мөнгөнтөгсөд зориулав
        </p>
      </div>

      <Card className="w-full overflow-hidden shadow-2xl border-none ring-1 ring-primary/10 bg-white/80 backdrop-blur-sm animate-in zoom-in fade-in duration-1000 delay-200">
        <div className="flex flex-col lg:flex-row min-h-[600px]">
          {/* Photo Side */}
          <div className="relative w-full lg:w-2/5 min-h-[350px] lg:min-h-full overflow-hidden group">
            <Image
              src={imageUrl}
              alt="Munguntugs"
              fill
              unoptimized
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              priority
              data-ai-hint="cat rose"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent" />
            <div className="absolute bottom-4 left-4 flex gap-2">
              <Heart className="text-white/80 w-5 h-5 animate-bounce delay-75" />
            </div>
          </div>

          {/* Content Side */}
          <div className="w-full lg:w-3/5 p-8 md:p-12 flex flex-col justify-center bg-white/40 relative">
            <div className="absolute top-4 right-4 text-primary/20">
              <Flower size={48} />
            </div>
            
            <div className="space-y-6 w-full">
              <div className="flex justify-start">
                <Heart className="text-primary w-8 h-8 fill-current" />
              </div>
              
              <div className="relative space-y-4">
                <p className="text-lg md:text-xl font-headline leading-relaxed text-foreground/90 animate-in fade-in duration-1000 delay-500">
                  Энэхүү баярт өдрийн мэндийг чамдаа хүргэе. Үргэлж гараар хийсэн цэцэг бэлэглэх нь дэндүү энгийн санагдаж магадгүй гэж бодоод, энэ удаад чамдаа зориулж амьд цэцэг бэлдлээ. Үүнээс ч илүү ихийг хийж өгөхийг хүссэн ч цаг хугацаа арай л амжсангүй.
                </p>

                <div className="p-4 rounded-xl bg-primary/5 border border-primary/10 space-y-2">
                  <p className="font-bold text-primary">Тэрхүү савны тухайд, мэдрэмждээ тохируулан эдгээрийг уншаарай:</p>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm md:text-base italic">
                    <li className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-[#32CD32]"></span> Ногоон: Ганцаардах үедээ</li>
                    <li className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-yellow-400"></span> Шар: Баяр хөөртэй үедээ</li>
                    <li className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-blue-500"></span> Цэнхэр: Гуниглах үедээ</li>
                    <li className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-purple-500"></span> Нил ягаан: Түгших үедээ</li>
                    <li className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-red-500"></span> Улаан: Уурлах үедээ</li>
                    <li className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-cyan-400"></span> Цайвар цэнхэр: Ядрах үедээ</li>
                    <li className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-pink-400"></span> Ягаан: Хайр халамж үгүйлэгдэх үедээ</li>
                  </ul>
                </div>

                <p className="text-lg md:text-xl font-headline leading-relaxed text-foreground/90">
                  Чи минь миний хувьд хэнтэй ч зүйрлэшгүй онцгой нэгэн учраас чамайг үргэлж тийм байгаасай гэж хүсдэг шүү. Мартын 8-ны мэнд хүргэе!
                </p>

                <p className="pt-4 font-bold text-primary text-right italic">
                  Чамайг үүрд хайрлах нэгнээс нь.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
